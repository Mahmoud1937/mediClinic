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
