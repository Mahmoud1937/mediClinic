import AppError from '../../../shared/utils/AppError'
import {getClinicSetupSummary,updateClinicDirectory,directoryHistory} from '../../../shared/services/clinicDirectoryService'
import {getSessionSnapshot} from '../../auth/utils/authSession'
import {dayKeys} from '../../branches/constants/branchesData'
import { requirePermission } from '../../auth/utils/authSession'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import { clinicProfileStorageKey, initialClinicProfile } from '../constants/clinicProfile'

function isProfile(record) {
  return record && typeof record.name === 'string' && typeof record.slug === 'string'
    && typeof record.phone === 'string' && ['Active', 'Suspended', 'Closed'].includes(record.status)
    && Number.isInteger(record.activeBranches) && Array.isArray(record.history)
    && record.history.every(entry => entry.id && Array.isArray(entry.fields) && typeof entry.at === 'string')
    && (record.logo === null || (typeof record.logo?.dataUrl === 'string' && record.logo.dataUrl.startsWith('data:image/')))
}

// Local preview adapter. Replace these operations with authenticated API calls when the backend is available.
export async function getClinicProfile() {
  const denied = requirePermission(PERMISSIONS.profileRead)
  if (denied) throw new AppError(denied)
  try {
    const saved = JSON.parse(localStorage.getItem(clinicProfileStorageKey))
    if (isProfile(saved)) return {...saved,...getClinicSetupSummary()}
  } catch { /* An unavailable or outdated browser record falls back to the design reference. */ }
  return {...structuredClone(initialClinicProfile),...getClinicSetupSummary()}
}

export async function updateClinicProfile({ values, logo }) {
  const denied = requirePermission(PERMISSIONS.profileUpdate)
  if (denied) throw new AppError(denied)
  const current = await getClinicProfile()
  const fields = ['name', 'status', 'phone'].filter(field => values[field] !== current[field])
  if (logo?.dataUrl !== current.logo?.dataUrl) fields.push('logo')
  const profile = {
    ...current, name:values.name, status:values.status, phone:values.phone, logo,
    history: fields.length ? [{
      id: crypto.randomUUID(), fields, actor: 'Rana Adel', initials: 'RA',
      at: new Date().toISOString(), kind: 'updated',
    }, ...current.history] : current.history,
  }
  // Do not report a successful save if browser storage rejects it.
  try { localStorage.setItem(clinicProfileStorageKey, JSON.stringify(profile)) } catch { throw new AppError('storage') }
  return profile
}

export async function setupClinicProfile({values,logo}){
  const denied=requirePermission(PERMISSIONS.profileUpdate);if(denied)throw new AppError(denied)
  const current=await getClinicProfile(),previous=localStorage.getItem(clinicProfileStorageKey)
  let wroteProfile=false,profile
  try{await updateClinicDirectory(PERMISSIONS.branchesCreate,directory=>{
    if(directory.branches.length)throw new AppError('clinicAlreadySetup')
    if(!values.branchName?.trim())throw new AppError('branchNameRequired',{branchName:'branchNameRequired'})
    const at=new Date().toISOString(),id=crypto.randomUUID()
    const branch={id,name:values.branchName.trim(),phone:values.branchPhone??'',address:values.branchAddress??'',isActive:true,managerId:null,createdAt:at,hours:Object.fromEntries(dayKeys.map(day=>[day,[]])),exceptions:[],history:[{...directoryHistory('hCreated'),values:{name:values.branchName}}]}
    directory.branches.push(branch)
    const owner=directory.users.find(user=>user.id===getSessionSnapshot()?.user.id)
    if(owner&&!owner.branches.includes(branch.name)){owner.branches.push(branch.name);owner.branchDates??={};owner.branchDates[branch.name]=at}
    profile={...current,name:values.name,phone:values.phone,status:'Active',logo,activeBranches:1,totalBranches:1,setupCompleted:true,firstBranchId:id,history:[{id:crypto.randomUUID(),fields:['name','phone'],actor:getSessionSnapshot()?.user.name??'Clinic Admin',initials:'CA',at,kind:'updated'},...current.history]}
    localStorage.setItem(clinicProfileStorageKey,JSON.stringify(profile));wroteProfile=true
    return branch
  })}catch(error){if(wroteProfile){try{if(previous===null)localStorage.removeItem(clinicProfileStorageKey);else localStorage.setItem(clinicProfileStorageKey,previous)}catch{throw new AppError('storage')}}if(error instanceof AppError)throw error;throw new AppError('storage')}
  return profile
}
