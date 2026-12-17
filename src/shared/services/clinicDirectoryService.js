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
function read() {
  let value
  try { value=localStorage.getItem(storageKey()) } catch(error){ if(error instanceof AppError)throw error; throw new AppError('storage') }
  if(!value)return structuredClone(initialDirectory)
  try {
    const data=JSON.parse(value)
    if(!Array.isArray(data.users)||!Array.isArray(data.doctors)||!Array.isArray(data.specialties))throw new Error()
    if(!data.doctors.every(doctor=>doctor.id&&Array.isArray(doctor.education)&&Array.isArray(doctor.experience)&&Array.isArray(doctor.history)&&data.users.some(user=>user.id===doctor.userId)&&data.specialties.some(item=>item.id===doctor.specialtyId)))throw new Error()
    return data
  }catch{throw new AppError('corruptData')}
}
export async function getClinicDirectory() {
  if(requirePermission(PERMISSIONS.doctorsRead)&&requirePermission(PERMISSIONS.specialtiesRead))throw new AppError(getSessionSnapshot()?'forbidden':'unauthorized')
  return read()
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
