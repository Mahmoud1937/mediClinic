import {z} from 'zod'
import {fileTypes} from '../constants/patientData'
const required=t=>z.string().trim().min(1,t('required')).max(200)
const phone=t=>z.string().trim().refine(value=>!value||/^\+?[\d ()-]{7,30}$/.test(value),t('phoneError'))
export function patientSchema(t){return z.object({name:required(t),mrn:required(t),gender:z.enum(['','Female','Male']),birthDate:z.string().refine(value=>!value||/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&value<=new Date().toISOString().slice(0,10),t('dateError')),phone:phone(t),nationalId:z.string().trim().refine(value=>!value||/^\d{14}$/.test(value),t('nationalError')),passport:z.string().trim().max(100),photo:z.string()})}
export function recordSchema(kind,t){
  const text=z.string().trim().max(4000)
  const schemas={
    contact:z.object({name:required(t),relationship:text,phone:phone(t),guardian:z.boolean(),emergency:z.boolean()}),
    allergy:z.object({substance:required(t),reaction:text,severity:z.enum(['Not specified','Mild','Moderate','Severe']),notes:text}),
    condition:z.object({name:required(t),onset:z.string().refine(value=>!value||/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value)),t('dateError')),status:z.enum(['Active','Resolved']),notes:text}),
    upload:z.object({type:z.enum(fileTypes),visitId:z.string(),orderId:z.string(),description:text}),
    request:z.object({type:z.enum(fileTypes),visitId:z.string(),orderId:z.string(),expiresAt:z.string().refine(value=>Date.parse(value)>Date.now()&&Date.parse(value)<=Date.now()+30*86400000,t('expiryError')),instructions:text}),
    message:z.object({appointmentId:z.string().min(1,t('required')),channel:z.enum(['WhatsApp','SMS']),message:z.string().trim().min(1,t('required')).max(500)}),
    plan:z.object({name:required(t),description:text}),consent:z.object({name:required(t),description:text}),
    invoice:z.object({description:required(t),total:z.coerce.number().min(0).max(10000000)}),
  }
  return schemas[kind]
}
