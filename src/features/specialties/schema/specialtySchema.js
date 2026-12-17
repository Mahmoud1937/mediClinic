import {z} from 'zod'
export function createSpecialtySchema(t){return z.object({specialtyId:z.string().min(1,t('choose'))})}
