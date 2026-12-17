import {authorizeEncounter,readEncounterRecords,mutateEncounterRecords} from '../../../shared/services/encounterRepository'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {doctors} from '../../appointments/constants/appointments'
import {emptyClinical,visitNow} from '../constants/visits'
import {createWalkInSchema,createCheckInSchema} from '../schema/visitSchema'
import {visitText} from '../constants/visitsCopy'
import {createVisitFromAppointment,visitHistory} from '../utils/createVisit'
import AppError from '../../../shared/utils/AppError'
import i18n from '../../../localization/i18n'

export async function getVisitRecords(){authorizeEncounter(PERMISSIONS.visitsRead);return readEncounterRecords()}
export async function createWalkIn(values){
  const input=createWalkInSchema(visitText(i18n.language.startsWith('ar'))).parse(values)
  return mutateEncounterRecords(PERMISSIONS.visitsCreate,records=>{
    if(!records.patients.some(item=>item.id===input.patientId))throw new AppError('patient')
    const doctor=doctors.find(item=>item.id===input.doctorId&&item.branch===input.branch)
    if(!doctor)throw new AppError('doctor')
    const at=visitNow()
    const visit={...input,id:crypto.randomUUID(),appointmentId:null,status:'Waiting',checkedInAt:at,startedAt:null,endedAt:null,scheduledAt:null,
      lateMinutes:0,clinical:emptyClinical(),invoice:null,conditions:[],allergies:[],previous:[],history:[visitHistory('walkInCreated',at)]}
    records.visits.push(visit);return visit
  })
}
export async function checkInAppointment({appointmentId,values}){
  const input=createCheckInSchema().parse(values)
  return mutateEncounterRecords(PERMISSIONS.visitsCreate,records=>{
    const appointment=records.appointments.find(item=>item.id===appointmentId)
    if(!appointment)throw new AppError('unavailable')
    return createVisitFromAppointment(records,appointment,input.payer)
  })
}
export async function transitionVisit({id,action}){
  return mutateEncounterRecords(PERMISSIONS.visitsUpdate,records=>{
    const visit=records.visits.find(item=>item.id===id)
    if(!visit)throw new AppError('recordMissing')
    const at=visitNow()
    if(action==='start'&&visit.status==='Waiting'){visit.status='InProgress';visit.startedAt=at}
    else if(action==='complete'&&visit.status==='InProgress'){visit.status='Completed';visit.endedAt=at}
    else if(action==='cancel'&&visit.status==='Waiting'){visit.status='Cancelled';visit.endedAt=at}
    else throw new AppError('transition')
    visit.history.push(visitHistory({start:'started',complete:'completed',cancel:'cancelled'}[action],at))
    const appointment=records.appointments.find(item=>item.id===visit.appointmentId)
    if(appointment){appointment.visit=visit.status==='InProgress'?'In progress':visit.status;if(action==='complete')appointment.status='completed';appointment.history.push({title:'Visit '+visit.status,at,actor:visit.history.at(-1).actor,reason:'Visit status updated'})}
    return visit
  })
}

export async function createVisitInvoice({id,total}){
  if(!Number.isFinite(total)||total<0)throw new AppError('unknown')
  return mutateEncounterRecords(PERMISSIONS.invoicesCreate,records=>{
    const visit=records.visits.find(item=>item.id===id)
    if(!visit)throw new AppError('recordMissing')
    if(visit.invoice)return visit
    visit.invoice={id:'INV-'+new Date().getFullYear()+'-'+crypto.randomUUID().slice(0,8).toUpperCase(),status:'Draft',total,paid:false}
    visit.history.push(visitHistory('invoiceCreated'))
    return visit
  })
}
