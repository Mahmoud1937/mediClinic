import { z } from 'zod'
import { visitTypes } from '../constants/visitTypes'

const wholeNumber = /^\d+$/

export const visitTypeSchema = z.object({
  doctorId: z.string(),
  type: z.enum(visitTypes.map(type => type.id), { error: 'Choose a visit type.' }),
  isEnabled: z.boolean(),
  duration: z.string().trim()
    .min(1, 'Enter the duration.')
    .regex(wholeNumber, 'Enter a whole number of minutes.')
    .refine(value => Number(value) >= 1, 'Duration must be at least 1.')
    .refine(value => Number(value) <= 1440, 'Duration must be 1440 or less.'),
  charge: z.enum(['free', 'price']),
  price: z.string().trim(),
  days: z.string().trim()
    .refine(value => !value || (wholeNumber.test(value) && Number(value) >= 1 && Number(value) <= 3650), 'Enter a number of days from 1 to 3650.'),
}).superRefine((values, context) => {
  if (values.charge !== 'price') return
  const message = !values.price ? 'Enter a price.'
    : !/^\d+(\.\d{1,2})?$/.test(values.price) || Number(values.price) <= 0 ? 'Enter a price above 0, or choose Free.' : null
  if (message) context.addIssue({ code: 'custom', path: ['price'], message })
})
