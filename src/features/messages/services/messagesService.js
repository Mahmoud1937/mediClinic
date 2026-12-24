import {doctors} from '../../appointments/constants/appointments'
import {readEncounterRecords,mutateEncounterRecords,authorizeEncounter} from '../../../shared/services/encounterRepository'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {getSessionSnapshot,requirePermission} from '../../auth/utils/authSession'
import {getClinicDirectory} from '../../../shared/services/clinicDirectoryService'
import AppError from '../../../shared/utils/AppError'
export const messageKey=['patient-messages']
export const defaultTexts={confirmed:'Hello {patient}, your appointment with {doctor} at {branch} is confirmed for {date} at {time}. {clinic}',reminder:'Reminder: you have an appointment at {time} with {doctor} at {branch}. To cancel, call {clinic_phone}.',moved:'Hello {patient}, your appointment has moved to {date} at {time} with {doctor}. {clinic}',cancelled:'Hello {patient}, your appointment with {doctor} on {date} was cancelled. To book again, call {clinic_phone}.'}
export const placeholders=['patient','doctor','branch','date','time','clinic','clinic_phone']
export function settingsFor(records){return {channel:'WhatsApp',backup:true,language:'English',reminder:24,...records.messageSettings,texts:{...defaultTexts,...records.messageSettings?.texts},enabled:{confirmed:true,reminder:true,moved:true,cancelled:true,...records.messageSettings?.enabled}}}
const canReadStaff=role=>!requirePermission(PERMISSIONS.usersRead)||role==='Doctor'&&!requirePermission(PERMISSIONS.doctorsRead)
export function flattenMessages(records){
  const result=[],seen=new Set(),status=message=>message.status==='Queued'?'Pending':message.status
  for(const appointment of records.appointments)for(const [index,message] of appointment.messages.entries()){
    const id=message.id??appointment.id+':'+index;seen.add(id)
    result.push({...message,id,recipientType:'patient',appointmentId:appointment.id,patientId:appointment.patientId,recipient:message.recipient??'',status:status(message)})
  }
  for(const patient of records.patients)for(const message of patient.messages??[])if(!seen.has(message.id)){
    result.push({...message,recipientType:'patient',patientId:patient.id,status:status(message)});seen.add(message.id)
  }
  for(const message of records.staffMessages??[])if(!seen.has(message.id)&&message.clinicId===getSessionSnapshot()?.user.clinicId&&canReadStaff(message.recipientRole)){
    result.push({...message,recipientType:'staff',status:status(message)});seen.add(message.id)
  }
  return result
}
export async function getMessageStaffRecipients(){
  authorizeEncounter(PERMISSIONS.messagesSend)
  if(requirePermission(PERMISSIONS.usersRead)&&requirePermission(PERMISSIONS.doctorsRead))throw new AppError('forbidden')
  const directory=await getClinicDirectory()
  return directory.users.filter(user=>user.isActive&&canReadStaff(user.role)&&directory.roles.some(role=>role.id===user.roleId&&role.isActive))
    .map(({id,name,nameAr,role,email,phone})=>({id,name,nameAr,role,email,phone}))
}
export function validMessageAddress(channel,address){
  if(typeof address!=='string'||!address.trim())return false
  return channel==='Email'?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address):['WhatsApp','SMS'].includes(channel)&&/^\+?[\d\s()-]+$/.test(address)&&/^\d{8,15}$/.test(address.replace(/\D/g,''))
}
export function getMessages(){authorizeEncounter(PERMISSIONS.messagesSend);return readEncounterRecords()}
export async function sendMessage({recipientType='patient',staffId,patientId,appointmentId,channel,text}){
  authorizeEncounter(PERMISSIONS.messagesSend)
  if(typeof text!=='string'||!text.trim()||text.length>500||!['patient','staff'].includes(recipientType))throw new AppError('message')
  if(recipientType==='staff'){
    if(patientId||appointmentId)throw new AppError('messageRecipient')
    const clinicId=getSessionSnapshot()?.user.clinicId,staff=(await getMessageStaffRecipients()).find(user=>user.id===staffId)
    if(!staff)throw new AppError('messageStaff')
    const recipient=channel==='Email'?staff.email:staff.phone
    if(!validMessageAddress(channel,recipient))throw new AppError('messageAddress')
    return mutateEncounterRecords(PERMISSIONS.messagesSend,records=>{
      if(getSessionSnapshot()?.user.clinicId!==clinicId||!canReadStaff(staff.role))throw new AppError('forbidden')
      const at=new Date().toISOString()
      // Same browser-only delivery simulation as the existing patient messaging preview.
      const message={id:crypto.randomUUID(),clinicId,recipientType:'staff',staffId:staff.id,recipientName:staff.name,recipientRole:staff.role,title:'Message from staff',text:text.trim(),channel,recipient,status:'Sent',at,sentAt:at,createdBy:getSessionSnapshot()?.user.name,deliveryMode:'preview'}
      records.staffMessages??=[];records.staffMessages.push(message)
      return message
    })
  }
  if(staffId||!['WhatsApp','SMS'].includes(channel))throw new AppError('message')
  return mutateEncounterRecords(PERMISSIONS.messagesSend,records=>{
    const patient=records.patients.find(item=>item.id===patientId)
    if(!patient?.phone)throw new AppError('message')
    const appointment=appointmentId?records.appointments.find(item=>item.id===appointmentId&&item.patientId===patientId):null
    if(appointmentId&&!appointment)throw new AppError('unavailable')
    const message={id:crypto.randomUUID(),title:'Message from staff',text:text.trim(),channel,recipient:patient.phone,status:'Queued',at:new Date().toISOString(),createdBy:getSessionSnapshot()?.user.name}
    if(appointment)appointment.messages.push(message);else{patient.messages??=[];patient.messages.push(message)}
    return message
  })
}
export function sendDueMessages(){return mutateEncounterRecords(PERMISSIONS.messagesSend,records=>{let count=0;const seen=new Set();const deliver=message=>{if(!['Queued','Pending'].includes(message.status)||message.scheduledAt&&Date.parse(message.scheduledAt)>Date.now())return;if(message.id&&seen.has(message.id))return;if(message.id)seen.add(message.id);const phone=message.recipient?.replace(/\D/g,'')??'';message.status=phone.length>=8&&phone.length<=15?'Sent':'Failed';message.error=phone?'Invalid phone number':'No contact address on file';if(message.status==='Sent')message.error=null;message.sentAt=new Date().toISOString();count++};for(const appointment of records.appointments)appointment.messages.forEach(deliver);for(const patient of records.patients)(patient.messages??[]).forEach(message=>{if(seen.has(message.id)){const source=records.appointments.flatMap(item=>item.messages).find(item=>item.id===message.id);Object.assign(message,source)}else deliver(message)});return count})}
export function saveMessageSettings(values){return mutateEncounterRecords(PERMISSIONS.messagesSend,records=>{if(values.texts)for(const text of Object.values(values.texts)){if(!text.trim()||text.length>500||[...text.matchAll(/\{([^{}]+)\}/g)].some(match=>!placeholders.includes(match[1])))throw new AppError('message')}if(values.channel&&!['WhatsApp','SMS'].includes(values.channel))throw new AppError('message');const current=settingsFor(records);records.messageSettings={...current,...values,texts:{...current.texts,...values.texts},enabled:{...current.enabled,...values.enabled}};return records.messageSettings})}

export function configureAutomaticMessages(records,appointment,messages){
  const settings=settingsFor(records),patient=records.patients.find(item=>item.id===appointment.patientId)
  const info={patient:patient?.name??'',doctor:doctors.find(doctor=>doctor.id===appointment.doctorId)?.name??appointment.doctorId,branch:appointment.branch??doctors.find(doctor=>doctor.id===appointment.doctorId)?.branch??'',date:appointment.date,time:appointment.time,clinic:'Al Noor Medical Group',clinic_phone:''}
  for(const message of messages){
    const key={'Booking confirmed':'confirmed','Reminder':'reminder','Rescheduled':'moved','Cancellation':'cancelled'}[message.title]
    if(!key)continue
    if(!settings.enabled[key]){message.status='Cancelled';continue}
    message.channel=settings.channel
    if(records.messageSettings?.texts?.[key])message.text=settings.texts[key].replace(/\{([^{}]+)\}/g,(match,key)=>info[key]??match)
  }
}
