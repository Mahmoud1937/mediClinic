import {updateClinicDirectory,directoryHistory} from '../../../shared/services/clinicDirectoryService'
import {mutateEncounterRecords} from '../../../shared/services/encounterRepository'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import AppError from '../../../shared/utils/AppError'
import {getSessionSnapshot} from '../../auth/utils/authSession'
import {dayKeys,dayNames,rangeLabel,rangesOverlap,managerCandidates,formatDateTime} from '../constants/branchesData'
import {createBranchSchema,hoursSchema,exceptionSchema,managerSchema} from '../schema/branchSchema'

const identity=value=>value
const record=(branch,action,values)=>branch.history.unshift({...directoryHistory(action),values:{name:branch.name,...values}})
function find(directory,id){const branch=directory.branches.find(item=>item.id===id);if(!branch)throw new AppError('recordMissing');return branch}
function editable(branch){if(!branch.isActive)throw new AppError('branchInactive')}
function duplicate(directory,name,exceptId){if(directory.branches.some(item=>item.id!==exceptId&&item.name.trim().toLowerCase()===name.trim().toLowerCase()))throw new AppError('duplicateBranch',{name:'duplicateBranch'})}
const cleanFields=values=>createBranchSchema(identity).parse(values)

export const createBranch=values=>updateClinicDirectory(PERMISSIONS.branchesCreate,directory=>{
  const fields=cleanFields(values);duplicate(directory,fields.name)
  const branch={id:crypto.randomUUID(),...fields,isActive:true,managerId:null,createdAt:new Date().toISOString(),hours:Object.fromEntries(dayKeys.map(key=>[key,[]])),exceptions:[],history:[]}
  record(branch,'hCreated',{});directory.branches.push(branch)
  return branch
})
export const updateBranch=({branchId,values})=>updateClinicDirectory(PERMISSIONS.branchesUpdate,directory=>{
  const branch=find(directory,branchId),fields=cleanFields(values);duplicate(directory,fields.name,branchId)
  if(fields.name!==branch.name)for(const user of directory.users){
    if(!user.branches.includes(branch.name))continue
    user.branches=user.branches.map(name=>name===branch.name?fields.name:name)
    if(user.branchDates?.[branch.name]){user.branchDates[fields.name]=user.branchDates[branch.name];delete user.branchDates[branch.name]}
  }
  Object.assign(branch,fields);record(branch,'hDetails',{})
  return branch
})
export const setBranchActive=({branchId,isActive})=>updateClinicDirectory(PERMISSIONS.branchesUpdate,directory=>{
  const branch=find(directory,branchId)
  if(branch.isActive===isActive)throw new AppError('transition')
  branch.isActive=isActive
  if(!isActive)branch.managerId=null
  record(branch,isActive?'hReactivated':'hDeactivated',{})
  return branch
})
export const setManager=({branchId,managerId})=>updateClinicDirectory(PERMISSIONS.branchesUpdate,directory=>{
  const branch=find(directory,branchId);editable(branch);managerSchema(identity).parse({managerId})
  const user=managerCandidates(directory,branch).find(item=>item.id===managerId)
  if(!user)throw new AppError('managerInvalid',{managerId:'managerInvalid'})
  branch.managerId=user.id;record(branch,'hManager',{manager:user.name})
  return branch
})
function overlapping(branch,key,candidate,exceptId){return branch.hours[key].filter(item=>item.active&&item.id!==exceptId&&rangesOverlap(item,candidate))}
export const saveHours=({branchId,rangeId,day,values})=>updateClinicDirectory(PERMISSIONS.branchesManageHours,directory=>{
  const branch=find(directory,branchId);editable(branch)
  const input=hoursSchema(identity,!!rangeId).parse(values)
  const days=rangeId?[day]:input.days
  if(input.active){const clash=days.filter(key=>overlapping(branch,key,input,rangeId).length);if(clash.length)throw new AppError('hoursOverlap',{to:'hoursOverlap'})}
  if(rangeId){const target=branch.hours[day].find(item=>item.id===rangeId);if(!target)throw new AppError('recordMissing');Object.assign(target,{from:input.from,to:input.to,active:input.active})}
  else for(const key of days)branch.hours[key].push({id:crypto.randomUUID(),from:input.from,to:input.to,active:input.active})
  for(const key of days)branch.hours[key].sort((a,b)=>a.from.localeCompare(b.from))
  record(branch,'hHours',{day:days.map(key=>dayNames[key][0]).join(', '),dayAr:days.map(key=>dayNames[key][1]).join('، '),range:rangeLabel(input)})
  return branch
})
export const deleteHours=({branchId,day,rangeId})=>updateClinicDirectory(PERMISSIONS.branchesManageHours,directory=>{
  const branch=find(directory,branchId);editable(branch)
  const target=branch.hours[day]?.find(item=>item.id===rangeId);if(!target)throw new AppError('recordMissing')
  branch.hours[day]=branch.hours[day].filter(item=>item.id!==rangeId)
  record(branch,'hHoursDeleted',{day:dayNames[day][0],dayAr:dayNames[day][1],range:rangeLabel(target)})
  return branch
})
export const saveException=({branchId,values})=>updateClinicDirectory(PERMISSIONS.branchesManageHours,directory=>{
  const branch=find(directory,branchId);editable(branch)
  const input=exceptionSchema(identity).parse(values),exception={id:crypto.randomUUID(),...input}
  branch.exceptions.push(exception);branch.exceptions.sort((a,b)=>a.start.localeCompare(b.start))
  record(branch,'hException',{type:input.type==='closed'?'Closed':'Extra availability',typeAr:input.type==='closed'?'مغلق':'توافر إضافي',start:formatDateTime(input.start,false),startAr:formatDateTime(input.start,true),end:formatDateTime(input.end,false),endAr:formatDateTime(input.end,true)})
  return exception
})
export const deleteException=({branchId,exceptionId})=>updateClinicDirectory(PERMISSIONS.branchesManageHours,directory=>{
  const branch=find(directory,branchId);editable(branch)
  const target=branch.exceptions.find(item=>item.id===exceptionId);if(!target)throw new AppError('recordMissing')
  branch.exceptions=branch.exceptions.filter(item=>item.id!==exceptionId)
  record(branch,'hExceptionDeleted',{reason:target.reason})
  return branch
})
// Flags the conflicting bookings for the front desk; nothing is cancelled or deleted.
export async function markConflictsForReschedule({branchId,exceptionId,appointmentIds}){
  const {result:changed}=await mutateEncounterRecords(PERMISSIONS.appointmentsUpdate,records=>{
    const actor=getSessionSnapshot()?.user.name??'Clinic Admin',changed=[]
    for(const item of records.appointments){
      if(!appointmentIds.includes(item.id)||!['pending','confirmed'].includes(item.status))continue
      item.history.push({title:item.status+' → reschedule',reason:'Branch exception overlaps this appointment.',at:new Date().toISOString(),actor})
      item.status='reschedule';changed.push(item.id)
    }
    return changed
  })
  return updateClinicDirectory(PERMISSIONS.branchesManageHours,directory=>{
    const branch=find(directory,branchId);if(!branch.exceptions.some(item=>item.id===exceptionId))throw new AppError('recordMissing')
    record(branch,'hResched',{n:changed.length});return changed
  })
}
