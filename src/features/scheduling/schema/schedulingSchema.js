import { z } from 'zod'
import { latePolicies, maxGraceMinutes } from '../constants/scheduling'

export const schedulingSchema = z.object({
  graceMinutes: z.string().trim()
    .min(1, 'Enter the grace period.')
    .regex(/^\d+$/, 'Enter a whole number of minutes.')
    .refine(value => Number(value) <= maxGraceMinutes, `Grace period must be ${maxGraceMinutes} or less.`),
  latePolicy: z.enum(latePolicies.map(policy => policy.value), { error: 'Choose a policy.' }),
})
