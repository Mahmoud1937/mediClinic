import {doctors} from './appointments'

export const insuranceCompanies = ['AXA Egypt', 'MetLife']
export const insuranceStatuses = ['Pending', 'Approved', 'Rejected']
export const archivedPatient = patient => !!patient && (patient.isArchived === true || !!patient.archivedAt || String(patient.status).toLowerCase() === 'archived')
export function insuranceDetails(appointment) {
  const insured = appointment.payer === 'Insurance' || insuranceCompanies.includes(appointment.payer)
  return {insured, company: appointment.insuranceCompany || (insured && appointment.payer !== 'Insurance' ? appointment.payer : ''), approval: insured ? appointment.insuranceApproval || 'Pending' : null}
}
export function sourceVisits(records, values, examinationOnly = false) {
  return (records.visits ?? []).filter(visit => {
    const branch = visit.branch ?? doctors.find(doctor => doctor.id === visit.doctorId)?.branch
    const ended = visit.endedAt?.slice(0,10)
    return visit.patientId === values.patientId && visit.status === 'Completed' && branch === values.branch && !!ended && ended <= values.bookingDate && (!examinationOnly || visit.visitType === 'Examination')
  }).sort((a,b) => b.endedAt.localeCompare(a.endedAt))
}
export function patientTreatmentPlans(records, patientId) {
  const embedded = (records.visits ?? []).filter(visit => visit.patientId === patientId).flatMap(visit => (visit.clinical?.treatmentPlans ?? []).map(plan => ({...plan,patientId})))
  const plans = [...(records.treatmentPlans ?? []), ...embedded].filter(plan => plan.id && plan.patientId === patientId && (plan.isActive === true || String(plan.status).toLowerCase() === 'active'))
  return plans.filter((plan,index) => plans.findIndex(item => item.id === plan.id) === index)
}
