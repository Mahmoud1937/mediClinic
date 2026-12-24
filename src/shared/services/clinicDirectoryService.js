import {hydrateStaff} from '../../features/staff/constants/staffData'
import {hydrateServices} from '../../features/services/constants/servicesData'
import {hydrateBranches,syncStaffBranches} from '../../features/branches/constants/branchesData'
import {permissionCatalog} from '../../features/staff/constants/permissionCatalog'
import AppError from '../utils/AppError'
import { getSessionSnapshot, requirePermission } from '../../features/auth/utils/authSession'
import { initialDirectory } from '../constants/clinicDirectoryData'
import { PERMISSIONS } from '../../features/auth/constants/permissionCodes'

export function requireDirectoryPermission(permission) {
  const error=requirePermission(permission)
  if(error)throw new AppError(error)
}
function storageKey() {
  const clinicId=getSessionSnapshot()?.user.clinicId
  if(!clinicId)throw new AppError('unauthorized')
  return 'clinic-directory-preview-v1:'+clinicId
}
function withBranches(directory) {
  hydrateBranches(directory)
  syncStaffBranches(directory)
  hydrateServices(directory)
  return directory
}
function read() {
  let value
  try { value=localStorage.getItem(storageKey()) } catch(error){ if(error instanceof AppError)throw error; throw new AppError('storage') }
  if(!value)return withBranches(hydrateStaff(structuredClone(initialDirectory),permissionCatalog))
  try {
    const data=JSON.parse(value)
    if(!Array.isArray(data.users)||!Array.isArray(data.doctors)||!Array.isArray(data.specialties))throw new Error()
    if(!data.doctors.every(doctor=>doctor.id&&Array.isArray(doctor.education)&&Array.isArray(doctor.experience)&&Array.isArray(doctor.history)&&data.users.some(user=>user.id===doctor.userId)&&data.specialties.some(item=>item.id===doctor.specialtyId)))throw new Error()
    return withBranches(hydrateStaff(data,permissionCatalog))
  }catch{throw new AppError('corruptData')}
}
export async function getClinicDirectory() {
  if([PERMISSIONS.servicesRead,PERMISSIONS.doctorsRead,PERMISSIONS.specialtiesRead,PERMISSIONS.usersRead,PERMISSIONS.rolesRead].every(permission=>requirePermission(permission)))throw new AppError(getSessionSnapshot()?'forbidden':'unauthorized')
  return read()
}
// Sign-in runs before a session exists, so it reads the stored preview directory directly.
export function isAccountDeactivated(clinicId,userId) {
  try {
    const data=JSON.parse(localStorage.getItem('clinic-directory-preview-v1:'+clinicId))
    return data?.users?.find(user=>user.id===userId)?.isActive===false
  } catch { return false }
}
// Self-service branch summary; it does not require staff-directory browsing permission.
export async function getOwnBranchAccess() {
  const session=getSessionSnapshot()
  if(!session || session.expiresAt<=Date.now())throw new AppError('unauthorized')
  const directory=read(), user=directory.users.find(item=>item.id===session.user.id)
  const role=session.user.role?.replace(/[\s_-]/g,'').toLowerCase()
  const clinicWide=['clinicowner','clinicadmin'].includes(role)||session.user.permissions.includes('clinic.access_all_branches')
  if(!clinicWide && (!user?.isActive || !directory.roles.find(role=>role.id===user.roleId)?.isActive))throw new AppError('forbidden')
  return directory.branches.filter(branch=>branch.isActive&&(clinicWide||user.branches.includes(branch.name)))
    .map(({id,name,nameAr,address})=>({id,name,nameAr,address}))
}
let queue=Promise.resolve()
export function updateClinicDirectory(permission, apply) {
  const run=()=>{
    requireDirectoryPermission(permission)
    const key=storageKey()
    const commit=()=>{
      requireDirectoryPermission(permission)
      const directory=read()
      const result=apply(directory)
      syncStaffBranches(directory)
      try{localStorage.setItem(key,JSON.stringify(directory))}catch{throw new AppError('storage')}
      return {directory,result}
    }
    return navigator.locks?navigator.locks.request(key,commit):commit()
  }
  const result=queue.then(run);queue=result.catch(()=>{})
  return result
}
export function directoryHistory(action) {
  return {id:crypto.randomUUID(),action,at:new Date().toISOString(),actor:getSessionSnapshot()?.user.name??'Clinic Admin'}
}

export function getClinicSetupSummary(){requireDirectoryPermission(PERMISSIONS.profileRead);const directory=read();return {activeBranches:directory.branches.filter(branch=>branch.isActive).length,totalBranches:directory.branches.length}}
