import { z } from 'zod'
export function createAuthSchemas(messages) {
  const email = z.string().trim().email(messages.emailError)
  const password = z.string().min(1, messages.passwordError)
  return {
    login: z.object({ email, password, remember: z.boolean().default(false) }),
    forgotPassword: z.object({ email }),
    resetPassword: z.object({
      resetCode: z.string().regex(/^\d{6}$/, messages.codeError),
      newPassword: z.string().min(6, messages.passwordLength),
      confirmation: z.string().min(1, messages.passwordError),
    }).refine(values => values.newPassword === values.confirmation, { path: ['confirmation'], message: messages.mismatch }),
  }
}
