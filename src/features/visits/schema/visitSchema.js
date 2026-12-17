import {z} from 'zod'
import {isValidDate} from '../../appointments/constants/appointments'
export function createWalkInSchema(t){
  return z.object({patientId:z.string().min(1,t('patientRequired')),doctorId:z.string().min(1,t('doctorRequired')),
    branch:z.enum(['Downtown','Northgate']),visitType:z.enum(['Examination','Consultation','Follow-up']),
    payer:z.enum(['Self-pay','AXA Egypt','MetLife']),notes:z.string().trim().max(4000)})
}
export function createCheckInSchema(){return z.object({payer:z.enum(['Self-pay','AXA Egypt','MetLife'])})}
export function createVisitFiltersSchema(){return z.object({date:z.string().refine(value=>value==='all'||isValidDate(value))})}
