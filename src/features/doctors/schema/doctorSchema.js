import { z } from 'zod'
import { clinicalRanks, academicTitles, directoryYear } from '../../../shared/constants/clinicDirectoryData'

export function createDoctorSchema(t, editing=false) {
  return z.object({
    userId:editing?z.string():z.string().min(1,t('userError')),
    specialtyId:z.string().min(1,t('specialtyError')),
    clinicalRank:z.enum(clinicalRanks,{error:t('required')}),
    academicTitle:z.union([z.literal(''),z.enum(academicTitles)]),
    licenseNumber:z.string().trim().max(100),bio:z.string().trim().max(4000),
  })
}
function year(t,optional=false) {
  return z.string().refine(value=>(optional&&!value)||(/^\d{4}$/.test(value)&&+value>=1900&&+value<=directoryYear),t('yearError'))
}
export function createEducationSchema(t) {
  return z.object({degree:z.string().trim().min(1,t('required')).max(200),universityName:z.string().trim().min(1,t('required')).max(200),
    facultyName:z.string().trim().max(200),graduationYear:year(t,true),country:z.string().trim().max(100)})
}
export function createExperienceSchema(t) {
  return z.object({position:z.string().trim().min(1,t('required')).max(200),organizationName:z.string().trim().min(1,t('required')).max(200),
    fromYear:year(t),toYear:year(t,true),isCurrent:z.boolean(),description:z.string().trim().max(4000)})
    .superRefine((values,ctx)=>{if(!values.isCurrent&&values.toYear&&+values.toYear<+values.fromYear)ctx.addIssue({code:'custom',path:['toYear'],message:t('toYearError')})})
}

const time=t=>z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/,t('timeError'))
export function doctorHoursSchema(t){return z.object({branchId:z.string().min(1,t('required')),days:z.array(z.enum(['sun','mon','tue','wed','thu','fri','sat'])).min(1,t('chooseDays')),from:time(t),to:time(t),active:z.boolean()})
  .refine(value=>value.to>value.from,{path:['to'],message:t('endAfterStart')})}
const dateTime=t=>z.string().regex(/^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/,t('dateError')).refine(value=>{
  const date=new Date(value);return !Number.isNaN(date.getTime())&&date.getFullYear()===+value.slice(0,4)&&date.getMonth()+1===+value.slice(5,7)&&date.getDate()===+value.slice(8,10)
},t('dateError'))
export const doctorExceptionSchema=t=>z.object({branchId:z.string().min(1,t('required')),type:z.enum(['leave','unavailable','extra']),start:dateTime(t),end:dateTime(t),reason:z.string().trim().max(500)})
  .refine(value=>value.end>value.start,{path:['end'],message:t('endAfterStart')})
export const doctorVisitSchema=t=>z.object({visitType:z.enum(['Examination','Consultation','Follow-up'],{error:t('required')}),duration:z.coerce.number().int().min(5).max(240),followUpDays:z.coerce.number().int().min(0).max(365)})
export const doctorPriceSchema=t=>z.object({branchId:z.string().min(1,t('required')),service:z.string().trim().min(1,t('required')).max(200),price:z.preprocess(value=>value===''?undefined:value,z.coerce.number().min(0).max(1000000))})
