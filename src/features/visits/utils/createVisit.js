import {getSessionSnapshot} from '../../auth/utils/authSession'
import {emptyClinical,elapsedMinutes,graceMinutes,visitNow} from '../constants/visits'
import AppError from '../../../shared/utils/AppError'

export function visitHistory(action,at=visitNow()){
  return {id:crypto.randomUUID(),action,at,actor:getSessionSnapshot()?.user.name??'Clinic Admin'}
}
export function createVisitFromAppointment(records,appointment,payer=appointment.payer){
  if(!['confirmed'].includes(appointment.status))throw new AppError('transition')
  const existing=records.visits.find(item=>item.appointmentId===appointment.id)
  if(existing)return existing
  if(appointment.visit)throw new AppError('transition')
  const checkedInAt=visitNow(),scheduledAt=appointment.date+'T'+appointment.time+':00'
  const lateMinutes=elapsedMinutes(scheduledAt,checkedInAt)??0
  const visit={id:crypto.randomUUID(),appointmentId:appointment.id,patientId:appointment.patientId,doctorId:appointment.doctorId,
    branch:appointment.doctorId==='hany'?'Northgate':'Downtown',visitType:appointment.visitType,payer,status:'Waiting',
    checkedInAt,startedAt:null,endedAt:null,scheduledAt,lateMinutes:lateMinutes>graceMinutes?lateMinutes:0,notes:appointment.notes??'',
    clinical:emptyClinical(),invoice:null,conditions:[],allergies:[],previous:[],history:[visitHistory('checkedIn',checkedInAt)]}
  records.visits.push(visit)
  Object.assign(appointment,{visit:'Waiting',visitId:visit.id,checkedInAt,payer})
  appointment.history.push({title:'Patient checked in',at:checkedInAt,actor:getSessionSnapshot()?.user.name??'Clinic Admin',reason:'Visit created with status Waiting'})
  return visit
}
