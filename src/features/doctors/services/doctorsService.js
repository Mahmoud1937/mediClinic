import { updateClinicDirectory, directoryHistory, getClinicDirectory, requireDirectoryPermission } from '../../../shared/services/clinicDirectoryService'
import { eligibleDoctorUsers } from '../../../shared/constants/clinicDirectoryData'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import AppError from '../../../shared/utils/AppError'
import { createDoctorSchema, createEducationSchema, createExperienceSchema } from '../schema/doctorSchema'
import { doctorText } from '../constants/doctorsCopy'
import i18n from '../../../localization/i18n'
import {saveUser} from '../../staff/services/staffService'
import {doctorHoursSchema,doctorExceptionSchema,doctorVisitSchema,doctorPriceSchema} from '../schema/doctorSchema'
import {assignedBranches,scheduleHours,doctorExceptionConflicts} from '../constants/doctorScheduleData'
import {rangesOverlap} from '../../branches/constants/branchesData'
import {mutateEncounterRecords} from '../../../shared/services/encounterRepository'
import {getSessionSnapshot} from '../../auth/utils/authSession'

export async function createDoctorAccount({values}){
  const saved=await saveUser({values:{...values,roleId:'doctor'},doctorProfile:true})
  return {...saved,result:saved.directory.doctors.find(doctor=>doctor.userId===saved.result.id)}
}
const scheduleText=()=>doctorText(i18n.language.startsWith('ar'))
function findDoctor(directory,id){const doctor=directory.doctors.find(item=>item.id===id);if(!doctor)throw new AppError('recordMissing');return doctor}
function doctorBranch(directory,doctor,branchId){const branch=assignedBranches(directory,doctor).find(item=>item.id===branchId);if(!branch?.isActive)throw new AppError('doctorBranch',{branchId:'doctorBranch'});return branch}
function audit(doctor,action,detail=''){doctor.history.unshift({...directoryHistory(action),detail})}
export const saveDoctorHours=({doctorId,id,values})=>updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{
  const doctor=findDoctor(directory,doctorId),input=doctorHoursSchema(scheduleText()).parse(values)
  const branch=doctorBranch(directory,doctor,input.branchId)
  doctor.hours??=[]
  const previous=id?doctor.hours.find(item=>item.id===id):null
  if(id&&!previous)throw new AppError('recordMissing')
  const days=previous?[previous.day]:[...new Set(input.days)]
  if(input.active&&doctor.hours.some(item=>item.id!==id&&item.active&&days.includes(item.day)&&rangesOverlap(item,input)))throw new AppError('hoursOverlap',{to:'hoursOverlap'})
  if(previous)Object.assign(previous,{branchId:branch.id,from:input.from,to:input.to,active:input.active})
  else for(const day of days)doctor.hours.push({id:crypto.randomUUID(),branchId:branch.id,day,from:input.from,to:input.to,active:input.active})
  doctor.hours.sort((a,b)=>a.from.localeCompare(b.from));doctor.weeklyHours=scheduleHours(doctor)
  audit(doctor,'hoursSaved',`${branch.name} · ${days.join(', ')} · ${input.from}–${input.to}`)
  return doctor
})
export const deleteDoctorHours=({doctorId,id})=>updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{
  const doctor=findDoctor(directory,doctorId),record=doctor.hours?.find(item=>item.id===id)
  if(!record)throw new AppError('recordMissing')
  doctor.hours=doctor.hours.filter(item=>item.id!==id);doctor.weeklyHours=scheduleHours(doctor)
  audit(doctor,'hoursDeleted',`${record.day} · ${record.from}–${record.to}`);return doctor
})
export const saveDoctorException=({doctorId,values})=>updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{
  const doctor=findDoctor(directory,doctorId),input=doctorExceptionSchema(scheduleText()).parse(values)
  const branch=doctorBranch(directory,doctor,input.branchId)
  const exception={...input,id:crypto.randomUUID()};doctor.exceptions??=[];doctor.exceptions.push(exception)
  audit(doctor,'exceptionSaved',`${branch.name} · ${input.start} – ${input.end} · ${input.reason}`)
  return exception
})
export const deleteDoctorException=({doctorId,id})=>updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{
  const doctor=findDoctor(directory,doctorId),record=doctor.exceptions?.find(item=>item.id===id)
  if(!record)throw new AppError('recordMissing')
  doctor.exceptions=doctor.exceptions.filter(item=>item.id!==id);audit(doctor,'exceptionDeleted',record.reason);return doctor
})
export async function rescheduleDoctorConflicts({doctorId,exception,branch,appointmentIds}){
  requireDirectoryPermission(PERMISSIONS.doctorsUpdate)
  const directory=await getClinicDirectory(),doctor=findDoctor(directory,doctorId)
  const savedException=doctor.exceptions?.find(item=>item.id===exception.id)
  if(!savedException||savedException.branchId!==branch.id)throw new AppError('recordMissing')
  const savedBranch=directory.branches.find(item=>item.id===savedException.branchId)
  if(!savedBranch)throw new AppError('recordMissing')
  const {result:changed}=await mutateEncounterRecords(PERMISSIONS.appointmentsUpdate,records=>{
    requireDirectoryPermission(PERMISSIONS.doctorsUpdate)
    const conflicts=doctorExceptionConflicts(records,doctor,savedException,savedBranch),changed=[]
    for(const appointment of conflicts){
      if(!appointmentIds.includes(appointment.id))continue
      appointment.history.push({title:appointment.status+' → reschedule',reason:'Doctor exception overlaps this appointment.',at:new Date().toISOString(),actor:getSessionSnapshot()?.user.name??'Clinic Admin'})
      appointment.status='reschedule';changed.push(appointment.id)
    }
    return changed
  })
  return updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{const doctor=findDoctor(directory,doctorId);audit(doctor,'conflictsMarked',String(changed.length));return changed})
}
export const saveDoctorSetting=({doctorId,kind,id,values})=>updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{
  if(!['visitOverrides','prices'].includes(kind))throw new AppError('recordMissing')
  const doctor=findDoctor(directory,doctorId),input=(kind==='prices'?doctorPriceSchema(scheduleText()):doctorVisitSchema(scheduleText())).parse(values)
  if(kind==='prices')doctorBranch(directory,doctor,input.branchId)
  doctor[kind]??=[]
  const previous=id?doctor[kind].find(item=>item.id===id):null
  if(id&&!previous)throw new AppError('recordMissing')
  const duplicate=doctor[kind].some(item=>item.id!==id&&(kind==='visitOverrides'?item.visitType===input.visitType:item.branchId===input.branchId&&item.service.toLowerCase()===input.service.toLowerCase()))
  if(duplicate)throw new AppError('doctorSettingDuplicate')
  if(previous)Object.assign(previous,input);else doctor[kind].push({...input,id:crypto.randomUUID()})
  audit(doctor,'settingsSaved',kind==='prices'?input.service:input.visitType);return doctor
})
export const deleteDoctorSetting=({doctorId,kind,id})=>updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{
  if(!['visitOverrides','prices'].includes(kind))throw new AppError('recordMissing')
  const doctor=findDoctor(directory,doctorId)
  if(!doctor[kind]?.some(item=>item.id===id))throw new AppError('recordMissing')
  doctor[kind]=doctor[kind].filter(item=>item.id!==id);audit(doctor,'settingsDeleted');return doctor
})

export async function saveDoctor({id,values}) {
  const input=createDoctorSchema(doctorText(i18n.language.startsWith('ar')),!!id).parse(values)
  return updateClinicDirectory(id?PERMISSIONS.doctorsUpdate:PERMISSIONS.doctorsCreate,directory=>{
    let doctor=id?directory.doctors.find(item=>item.id===id):null
    if(id&&!doctor)throw new AppError('recordMissing')
    if(!id&&!eligibleDoctorUsers(directory).some(user=>user.id===input.userId))throw new AppError('doctorUser',{userId:'doctorUser'})
    const specialty=directory.specialties.find(item=>item.id===input.specialtyId)
    if(!specialty||(!specialty.isEnabled&&doctor?.specialtyId!==specialty.id))throw new AppError('specialtyDisabled',{specialtyId:'specialtyDisabled'})
    if(input.licenseNumber&&directory.doctors.some(item=>item.id!==id&&item.licenseNumber.toLowerCase()===input.licenseNumber.toLowerCase()))throw new AppError('duplicateLicense',{licenseNumber:'duplicateLicense'})
    if(doctor){Object.assign(doctor,{...input,userId:doctor.userId});doctor.history.unshift(directoryHistory('updated'))}
    else{doctor={...input,id:crypto.randomUUID(),isActive:true,education:[],experience:[],weeklyHours:0,history:[directoryHistory('created')]};directory.doctors.push(doctor)}
    return doctor
  })
}
export async function setDoctorActive({id,isActive}) {
  return updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{
    const doctor=directory.doctors.find(item=>item.id===id)
    if(!doctor)throw new AppError('recordMissing')
    if(isActive&&!directory.users.some(user=>user.id===doctor.userId&&user.isActive&&user.role==='Doctor'))throw new AppError('doctorUser')
    if(doctor.isActive!==isActive){doctor.isActive=isActive;doctor.history.unshift(directoryHistory(isActive?'reactivated':'deactivated'))}
    return doctor
  })
}
export async function saveDoctorRecord({doctorId,kind,id,values}) {
  if(!['education','experience'].includes(kind))throw new AppError('recordMissing')
  const t=doctorText(i18n.language.startsWith('ar'))
  const input=(kind==='education'?createEducationSchema(t):createExperienceSchema(t)).parse(values)
  if(kind==='experience'&&input.isCurrent)input.toYear=''
  return updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{
    const doctor=directory.doctors.find(item=>item.id===doctorId)
    if(!doctor)throw new AppError('recordMissing')
    if(id){const record=doctor[kind].find(item=>item.id===id);if(!record)throw new AppError('recordMissing');Object.assign(record,input)}
    else doctor[kind].push({...input,id:crypto.randomUUID()})
    doctor.history.unshift(directoryHistory(kind+'Saved'))
    return doctor
  })
}
export async function deleteDoctorRecord({doctorId,kind,id}) {
  if(!['education','experience'].includes(kind))throw new AppError('recordMissing')
  return updateClinicDirectory(PERMISSIONS.doctorsUpdate,directory=>{
    const doctor=directory.doctors.find(item=>item.id===doctorId)
    if(!doctor||!doctor[kind].some(item=>item.id===id))throw new AppError('recordMissing')
    doctor[kind]=doctor[kind].filter(item=>item.id!==id)
    doctor.history.unshift(directoryHistory(kind+'Deleted'))
    return doctor
  })
}
