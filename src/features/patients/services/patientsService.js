import {readEncounterRecords,mutateEncounterRecords,authorizeEncounter} from '../../../shared/services/encounterRepository'
import {getSessionSnapshot} from '../../auth/utils/authSession'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import AppError from '../../../shared/utils/AppError'
import {hydratePatient,isArchived} from '../constants/patientData'
import {patientSchema,recordSchema} from '../schema/patientSchema'
import {patientText} from '../constants/patientCopy'
import i18n from '../../../localization/i18n'
import {savePatientFile} from './patientFiles'

const t=key=>patientText(i18n.language.startsWith('ar'))(key)
function normalize(records){records.patients=records.patients.map(hydratePatient);return records}
function find(records,id){const index=records.patients.findIndex(patient=>patient.id===id);if(index<0)throw new AppError('recordMissing');return records.patients[index]=hydratePatient(records.patients[index])}
function audit(patient,action){patient.audit.unshift({id:crypto.randomUUID(),action,actor:getSessionSnapshot()?.user.name??'Clinic Admin',at:new Date().toISOString()})}
function fail(field,message){throw new AppError('patientValidation',{[field]:message})}
export async function getPatients(){authorizeEncounter(PERMISSIONS.patientsRead);return normalize(readEncounterRecords())}
export function savePatient({id,values}){
  const input=patientSchema(t).parse(values)
  return mutateEncounterRecords(id?PERMISSIONS.patientsUpdate:PERMISSIONS.patientsCreate,records=>{
    for(const field of ['mrn','nationalId','passport'])if(input[field]&&records.patients.some(patient=>patient.id!==id&&patient[field]?.toLowerCase()===input[field].toLowerCase()))fail(field,t('duplicate'))
    const patient=id?find(records,id):hydratePatient({id:crypto.randomUUID(),registeredAt:new Date().toISOString()})
    Object.assign(patient,input);audit(patient,id?'detailsUpdated':'registered')
    if(!id)records.patients.push(patient)
    return patient
  })
}
export function setPatientArchived({id,archived}){return mutateEncounterRecords(PERMISSIONS.patientsArchive,records=>{const patient=find(records,id);patient.isArchived=archived;patient.status=archived?'Archived':'Active';patient.archivedAt=archived?new Date().toISOString():null;audit(patient,archived?'archived':'reactivated');return patient})}
export async function savePatientRecord({patientId,kind,id,values,file}){
  const input=recordSchema(kind,t).parse(values)
  const permission=kind==='message'?PERMISSIONS.messagesSend:kind==='invoice'?PERMISSIONS.invoicesCreate:kind==='contact'?PERMISSIONS.patientsContacts:PERMISSIONS.patientsUpdate
  authorizeEncounter(permission)
  if(kind==='upload'){
    if(!file||file.size>600*1024||!['application/pdf','image/png','image/jpeg','image/webp'].includes(file.type))fail('file',t('fileError'))
    id=crypto.randomUUID();await savePatientFile(id,file)
  }
  return mutateEncounterRecords(permission,records=>{
    const patient=find(records,patientId)
    if(isArchived(patient))throw new AppError('patientArchived')
    if(['upload','request'].includes(kind)){
      if(input.visitId&&!records.visits.some(visit=>visit.id===input.visitId&&visit.patientId===patientId))fail('visitId',t('invalidVisit'))
      if(input.orderId){const visit=records.visits.find(visit=>visit.id===input.visitId&&visit.patientId===patientId);if(!visit?.clinical?.orders?.some(order=>order.id===input.orderId))fail('orderId',t('invalidOrder'))}
    }
    if(kind==='message'){
      if(!patient.phone)throw new AppError('message')
      const appointment=records.appointments.find(item=>item.id===input.appointmentId&&item.patientId===patientId)
      if(!appointment)fail('appointmentId',t('invalidAppointment'))
      const message={id:crypto.randomUUID(),title:'Message from staff',text:input.message,channel:input.channel,recipient:patient.phone,status:'Queued',at:new Date().toISOString()}
      appointment.messages.push(message);patient.messages.push(message);audit(patient,'messageQueued');return message
    }
    if(kind==='invoice'){
      const invoice={...input,id:crypto.randomUUID(),patientId,status:'Draft',number:'DRAFT-'+Date.now(),balance:input.total,createdAt:new Date().toISOString()}
      records.patientInvoices??=[];records.patientInvoices.push(invoice);audit(patient,'invoiceCreated');return invoice
    }
    if(kind==='plan'){
      const plan={...input,id:crypto.randomUUID(),patientId,status:'Active',isActive:true,createdAt:new Date().toISOString(),doctorName:getSessionSnapshot()?.user.name,steps:[]}
      records.treatmentPlans??=[];records.treatmentPlans.push(plan);audit(patient,'planCreated');return plan
    }
    const collection={contact:'contacts',allergy:'allergies',condition:'conditions',upload:'documents',request:'uploadRequests',consent:'consents'}[kind]
    if(kind==='allergy'&&patient.allergies.some(item=>item.id!==id&&item.substance.toLowerCase()===input.substance.toLowerCase()))fail('substance',t('duplicateAllergy'))
    let record=id&&kind!=='upload'?patient[collection].find(item=>item.id===id):null
    if(id&&kind!=='upload'&&!record)throw new AppError('recordMissing')
    if(record)Object.assign(record,input)
    else {record={...input,id:id??crypto.randomUUID(),createdAt:new Date().toISOString(),createdBy:getSessionSnapshot()?.user.name,...(kind==='allergy'?{isActive:true}:{}),...(kind==='upload'?{name:file.name,mime:file.type,size:file.size,source:'Staff upload'}:{}),...(['request','consent'].includes(kind)?{status:'Pending'}:{})};patient[collection].push(record)}
    audit(patient,kind+'Saved');return record
  })
}
export function changePatientRecord({patientId,kind,id}){return mutateEncounterRecords(kind==='contact'?PERMISSIONS.patientsContacts:PERMISSIONS.patientsUpdate,records=>{
  const patient=find(records,patientId),collection={contact:'contacts',allergy:'allergies',condition:'conditions',request:'uploadRequests'}[kind]
  if(isArchived(patient))throw new AppError('patientArchived')
  const record=patient[collection]?.find(item=>item.id===id);if(!record)throw new AppError('recordMissing')
  if(kind==='contact')patient.contacts=patient.contacts.filter(item=>item.id!==id)
  if(kind==='allergy')record.isActive=!record.isActive
  if(kind==='condition')record.status=record.status==='Resolved'?'Active':'Resolved'
  if(kind==='request'){if(record.status!=='Pending')throw new AppError('transition');record.status='Revoked'}
  audit(patient,kind+'Changed');return patient
})}
