import { updateClinicDirectory, directoryHistory } from '../../../shared/services/clinicDirectoryService'
import { eligibleDoctorUsers } from '../../../shared/constants/clinicDirectoryData'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import AppError from '../../../shared/utils/AppError'
import { createDoctorSchema, createEducationSchema, createExperienceSchema } from '../schema/doctorSchema'
import { doctorText } from '../constants/doctorsCopy'
import i18n from '../../../localization/i18n'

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
