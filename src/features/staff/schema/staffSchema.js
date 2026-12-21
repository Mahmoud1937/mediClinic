import {z} from 'zod'
import {clinicalRanks,academicTitles} from '../../../shared/constants/clinicDirectoryData'

const password = t=>z.string().min(8,t('passwordError')).max(128,t('passwordError'))
export function passwordSchema(t){return z.object({password:password(t),confirmPassword:z.string()}).refine(values=>values.password===values.confirmPassword,{path:['confirmPassword'],message:t('passwordMismatch')})}
export function userSchema(t,editing=false){
  return z.object({name:z.string().trim().min(1,t('required')).max(200),email:z.email(t('emailError')).trim().toLowerCase(),phone:z.string().trim().max(30).refine(value=>!value||/^\+?[\d\s()-]{7,30}$/.test(value),t('phoneError')),
    roleId:z.string().min(1,t('required')),branches:z.array(z.string()),password:editing?z.string():password(t),confirmPassword:z.string(),
    specialtyId:z.string(),clinicalRank:z.enum(clinicalRanks),academicTitle:z.union([z.literal(''),z.enum(academicTitles)]),licenseNumber:z.string().trim().max(100),bio:z.string().trim().max(4000),
  }).superRefine((values,ctx)=>{
    if(!editing&&values.password!==values.confirmPassword)ctx.addIssue({code:'custom',path:['confirmPassword'],message:t('passwordMismatch')})
    if(!editing&&values.roleId==='doctor'&&!values.specialtyId)ctx.addIssue({code:'custom',path:['specialtyId'],message:t('required')})
  })
}
export const roleSchema=t=>z.object({name:z.string().trim().min(1,t('required')).max(100),code:z.string().trim().min(1,t('required')).max(64).regex(/^[A-Z][A-Z0-9_]*$/,t('codeError'))})
