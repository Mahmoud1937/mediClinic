import { z } from 'zod'

export function createClinicProfileSchema(copy) {
  return z.object({
    name: z.string().trim().min(1, copy.nameError).max(150, copy.nameError),
    status: z.enum(['Active', 'Suspended', 'Closed'], { error: copy.statusError }),
    phone: z.string().trim().refine(value => !value || (
      /^\+?[0-9 ()-]+$/.test(value) && value.replace(/\D/g, '').length >= 8 && value.replace(/\D/g, '').length <= 15
    ), copy.phoneError),
  })
}
