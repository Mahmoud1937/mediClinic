import {z} from 'zod'
import {timeToMinutes,dayKeys} from '../constants/branchesData'

const time=t=>z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/,t('timeError'))
export const createBranchSchema=t=>z.object({
  name:z.string().trim().min(1,t('nameError')).max(80,t('nameError')),
  phone:z.string().trim().refine(value=>!value||/^\+?[\d\s()-]{7,20}$/.test(value),t('phoneError')),
  address:z.string().trim().max(200,t('addressError')),
})
export const managerSchema=t=>z.object({managerId:z.string().min(1,t('chooseManager'))})
export const hoursSchema=(t,editing)=>z.object({
  days:editing?z.array(z.enum(dayKeys)):z.array(z.enum(dayKeys)).min(1,t('chooseDays')),from:time(t),to:time(t),active:z.boolean(),
}).refine(values=>timeToMinutes(values.to)>timeToMinutes(values.from),{path:['to'],message:t('rangeError')})
export const exceptionSchema=t=>z.object({
  type:z.enum(['closed','extra']),reason:z.string().trim().min(1,t('reasonError')).max(120,t('reasonError')),
  start:z.string().min(1,t('startError')),end:z.string().min(1,t('endError')),
}).refine(values=>!values.start||!values.end||values.end>values.start,{path:['end'],message:t('endError')})
