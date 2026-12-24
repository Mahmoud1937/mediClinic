import { z } from 'zod'
import { maxLeadMinutes, maxWindowDays } from '../constants/onlineBooking'

const wholeNumber = (label, min, max) => z.string().trim()
  .min(1, `Enter the ${label}.`)
  .regex(/^\d+$/, 'Enter a whole number.')
  .refine(value => Number(value) >= min && Number(value) <= max, `Enter a number from ${min} to ${max}.`)

export const onlineBookingSchema = z.object({
  isEnabled: z.boolean(),
  requiresApproval: z.boolean(),
  allowsNewPatients: z.boolean(),
  windowDays: wholeNumber('booking window', 1, maxWindowDays),
  leadMinutes: wholeNumber('minimum lead time', 0, maxLeadMinutes),
}).refine(values => Number(values.leadMinutes) < Number(values.windowDays) * 1440, {
  path: ['leadMinutes'], message: 'Lead time must be shorter than the booking window.',
})
