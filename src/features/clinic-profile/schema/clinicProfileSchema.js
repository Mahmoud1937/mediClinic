import { z } from 'zod'

export function createClinicProfileSchema(copy,setup=false) {
  return z.object({
    name: z.string().trim().min(1, copy.nameError).max(150, copy.nameError),
    status: z.enum(['Active', 'Suspended', 'Closed'], { error: copy.statusError }),
    phone: z.string().trim().refine(value => !value || (
      /^\+?[0-9 ()-]+$/.test(value) && value.replace(/\D/g, '').length >= 8 && value.replace(/\D/g, '').length <= 15
    ), copy.phoneError),
    branchName:z.string().trim().max(150).default(''),branchPhone:z.string().trim().default(''),branchAddress:z.string().trim().max(500).default(''),
  }).superRefine((values,ctx)=>{if(setup&&!values.branchName)ctx.addIssue({code:'custom',path:['branchName'],message:copy.nameError});if(setup&&values.branchPhone&&!/^\+?[0-9 ()-]{8,25}$/.test(values.branchPhone))ctx.addIssue({code:'custom',path:['branchPhone'],message:copy.phoneError})})
}
