import { z } from 'zod'
import { isValidDate } from '../constants/appointments'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

const message = code => getErrorMessage({ code })
const phone = () => z.string().trim().refine(value => /^\+?[0-9 ()-]+$/.test(value) && value.replace(/\D/g, '').length >= 8 && value.replace(/\D/g, '').length <= 15, message('phone'))
export function createBookingSchema(register = false) {
  return z.object({
    patientId: z.string(), branch: z.enum(['Downtown', 'Northgate']),
    doctorId: z.string().min(1, message('doctor')),
    bookingDate: z.string().refine(isValidDate, message('date')),
    time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, message('slot')),
    visitType: z.enum(['Examination', 'Consultation', 'Follow-up']),
    service: z.enum(['None', 'ECG']), payer: z.enum(['Self-pay', 'AXA Egypt', 'MetLife']),
    notes: z.string().trim().max(4000),
    fullName: z.string().trim(), mrn: z.string().trim(), phone: z.string().trim(),
    nationalId: z.string().trim(), gender: z.enum(['Female', 'Male']), birthDate: z.string(),
  }).superRefine((values, context) => {
    const issue = (path, code) => context.addIssue({ code: 'custom', path: [path], message: message(code) })
    if (!register) { if (!values.patientId) issue('patientId', 'patient'); return }
    if (!values.fullName) issue('fullName', 'patientName')
    if (!values.mrn) issue('mrn', 'mrn')
    if (!phone().safeParse(values.phone).success) issue('phone', 'phone')
    if (values.nationalId && !/^\d{14}$/.test(values.nationalId)) issue('nationalId', 'nationalId')
    if (values.birthDate && (!isValidDate(values.birthDate) || values.birthDate > values.bookingDate)) issue('birthDate', 'birthDate')
  })
}
export function createAppointmentActionSchema(action) {
  return z.object({
    date: z.string(), time: z.string(), reason: z.string().trim().max(4000),
    message: z.string().trim(), channel: z.enum(['WhatsApp', 'SMS']),
  }).superRefine((values, context) => {
    const issue = (path, code) => context.addIssue({ code: 'custom', path: [path], message: message(code) })
    if (action === 'reschedule') {
      if (!isValidDate(values.date)) issue('date', 'date')
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(values.time)) issue('time', 'slot')
    }
    if (action === 'reject' && !values.reason) issue('reason', 'reason')
    if (action === 'message' && (!values.message || values.message.length > 500)) issue('message', 'message')
  })
}
