import {configureAutomaticMessages} from '../../messages/services/messagesService'
import {readEncounterRecords as readRecords,mutateEncounterRecords as mutateRecords} from '../../../shared/services/encounterRepository'
import {createVisitFromAppointment} from '../../visits/utils/createVisit'
import { doctors, isSlotAvailable } from '../constants/appointments'
import {archivedPatient,sourceVisits,patientTreatmentPlans,insuranceDetails} from '../constants/bookingOptions'
import { createBookingSchema, createAppointmentActionSchema, createInsuranceSchema } from '../schema/appointmentSchema'
import { getSessionSnapshot, requirePermission } from '../../auth/utils/authSession'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import AppError from '../../../shared/utils/AppError'

function authorize(permission) {
  const error = requirePermission(permission)
  if (error) throw new AppError(error)
}
export async function getAppointmentRecords() { authorize(PERMISSIONS.appointmentsRead); return readRecords() }
export function appointmentDuration(visitType, service) { return service === 'ECG' || visitType === 'Consultation' ? 30 : 20 }
function actor() { return getSessionSnapshot()?.user.name ?? 'Clinic Admin' }
function history(title, reason) { return { title, reason, at: new Date().toISOString(), actor: actor() } }

export async function bookAppointment({ values: rawValues, register }) {
  const values = createBookingSchema(register).parse(rawValues)
  return mutateRecords(PERMISSIONS.appointmentsCreate, records => {
    if (register) authorize(PERMISSIONS.patientsCreate)
    const doctor = doctors.find(doctor => doctor.id === values.doctorId)
    if (!doctor || doctor.branch !== values.branch) throw new AppError('doctor', { doctorId: 'doctor' })
    const duration = appointmentDuration(values.visitType, values.service)
    if (!isSlotAvailable(records.appointments, values.doctorId, values.bookingDate, values.time, duration)) throw new AppError('slot', { time: 'slot' })
    let patient = records.patients.find(patient => patient.id === values.patientId)
    if (register) {
      if (records.patients.some(patient => patient.mrn.toLowerCase() === values.mrn.toLowerCase())) throw new AppError('mrn', { mrn: 'mrn' })
      if (values.nationalId && records.patients.some(patient => patient.nationalId === values.nationalId)) throw new AppError('nationalId', { nationalId: 'nationalId' })
      patient = {
        id: crypto.randomUUID(), name: values.fullName, mrn: values.mrn, phone: values.phone,
        nationalId: values.nationalId, gender: values.gender, birthDate: values.birthDate,
        age: values.birthDate ? Math.floor((new Date(values.bookingDate) - new Date(values.birthDate)) / 31557600000) : null,
      }
      records.patients.push(patient)
    }
    if (!patient) throw new AppError('patient', { patientId: 'patient' })
    if(archivedPatient(patient))throw new AppError('patientArchived',{patientId:'patientArchived'})
    const sourceField=values.visitType==='Consultation'?'sourceExaminationId':values.visitType==='Follow-up'?'sourceVisitId':null
    if(sourceField&&!sourceVisits(records,{...values,patientId:patient.id},values.visitType==='Consultation').some(visit=>visit.id===values[sourceField]))throw new AppError(values.visitType==='Consultation'?'sourceExamination':'sourceVisit',{[sourceField]:values.visitType==='Consultation'?'sourceExamination':'sourceVisit'})
    if(values.visitType==='Follow-up'&&values.treatmentPlanId&&!patientTreatmentPlans(records,patient.id).some(plan=>plan.id===values.treatmentPlanId))throw new AppError('treatmentPlan',{treatmentPlanId:'treatmentPlan'})
    const item = {
      id: crypto.randomUUID(), patientId: patient.id, doctorId: values.doctorId,
      date: values.bookingDate, time: values.time, duration, visitType: values.visitType,
      source: 'Reception', payer: values.payer, service: values.service, notes: values.notes,
      insuranceCompany:values.payer==='Insurance'?values.insuranceCompany:null,
      insuranceApproval:values.payer==='Insurance'?values.insuranceApproval:null,
      sourceExaminationId:values.visitType==='Consultation'?values.sourceExaminationId:null,
      sourceVisitId:values.visitType==='Follow-up'?values.sourceVisitId:null,
      treatmentPlanId:values.visitType==='Follow-up'?values.treatmentPlanId||null:null,
      status: 'confirmed', visit: null, history: [history('Confirmed', 'Booked at reception')],
      messages: [{ title: 'Booking confirmed', channel: 'SMS', status: 'Queued', recipient: patient.phone, text: `Your appointment is confirmed for ${values.bookingDate} at ${values.time}.`, at: new Date().toISOString() }],
    }
    configureAutomaticMessages(records,item,item.messages)
    records.appointments.push(item)
    return item
  })
}
export async function performAppointmentAction({ id, action, values: rawValues }) {
  const values = action === 'checkin' ? null : createAppointmentActionSchema(action).parse(rawValues)
  return mutateRecords(action === 'message' ? PERMISSIONS.messagesSend : PERMISSIONS.appointmentsUpdate, records => {
    const item = records.appointments.find(item => item.id === id)
    if (!item) throw new AppError('unavailable')
    const allowed = {
      approve: item.status === 'pending', reject: item.status === 'pending',
      cancel: ['confirmed', 'reschedule'].includes(item.status) && !item.visit,
      reschedule: ['confirmed', 'reschedule'].includes(item.status) && !item.visit,
      noshow: item.status === 'confirmed' && !item.visit,
      checkin: item.status === 'confirmed' && !item.visit, message: true,
    }
    if (!allowed[action]) throw new AppError('transition')
    const patient = records.patients.find(patient => patient.id === item.patientId)
    if (action === 'checkin') {
      authorize(PERMISSIONS.visitsCreate)
      createVisitFromAppointment(records,item)
      return item
    }
    if (action === 'message') {
      if (!patient.phone) throw new AppError('message')
      item.messages.push({ title: 'Message from staff', channel: values.channel, status: 'Queued', text: values.message, recipient: patient.phone, at: new Date().toISOString() })
      return item
    }
    const date = action === 'reschedule' ? values.date : item.date
    const time = action === 'reschedule' ? values.time : item.time
    if (['reschedule', 'approve'].includes(action) && !isSlotAvailable(records.appointments, item.doctorId, date, time, item.duration, id)) throw new AppError('slot', { time: 'slot' })
    const previousMessageCount=item.messages.length
    const previousStatus = item.status
    const status = { cancel: 'cancelled', reject: 'cancelled', approve: 'confirmed', reschedule: 'confirmed', noshow: 'noshow' }[action]
    const entry = history(`${previousStatus} → ${status}`, values.reason || action)
    if (action === 'reschedule') Object.assign(entry, { oldDate: item.date, oldTime: item.time, newDate: date, newTime: time })
    item.status = status; item.date = date; item.time = time; item.history.push(entry)
    if (['approve', 'cancel', 'reject', 'reschedule'].includes(action)) {
      if (['cancel', 'reject'].includes(action)) item.messages = item.messages.map(message => message.status === 'Queued' ? { ...message, status: 'Cancelled' } : message)
      item.messages.push({
        title: { approve: 'Booking confirmed', cancel: 'Cancellation', reject: 'Cancellation', reschedule: 'Rescheduled' }[action],
        channel: 'SMS', status: 'Queued', recipient: patient.phone, at: new Date().toISOString(),
        text: action === 'reschedule' ? `Your appointment was rescheduled to ${date} at ${time}.` : action === 'approve' ? 'Your appointment has been confirmed.' : 'Your appointment has been cancelled.',
      })
    }
    configureAutomaticMessages(records,item,item.messages.slice(previousMessageCount))
    return item
  })
}

export async function updateAppointmentInsurance({id,values:rawValues}){
  const values=createInsuranceSchema().parse(rawValues)
  return mutateRecords(PERMISSIONS.appointmentsUpdate,records=>{
    const item=records.appointments.find(item=>item.id===id)
    if(!item)throw new AppError('unavailable')
    if(!insuranceDetails(item).insured)throw new AppError('transition')
    item.insuranceCompany=values.insuranceCompany;item.insuranceApproval=values.insuranceApproval
    item.history.push(history('Insurance approval updated',values.insuranceCompany+' · '+values.insuranceApproval))
    return item
  })
}
