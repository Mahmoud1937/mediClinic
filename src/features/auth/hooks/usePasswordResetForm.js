import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { exampleEmail } from '../constants/authCopy'
import { authPaths } from '../constants/authRoutes'
import { createAuthSchemas } from '../schema/authSchema'
import { authValidationCopy } from '../constants/authValidationCopy'
import useAuthMutations from './useAuthMutations'

export default function usePasswordResetForm(page, arabic) {
  const messages = authValidationCopy[arabic ? 'ar' : 'en']
  const schema = useMemo(() => createAuthSchemas(messages), [messages])
  const form = useForm({
    resolver: zodResolver(page === 'forgot-password' ? schema.forgotPassword : schema.resetPassword),
    defaultValues: { email: exampleEmail, resetCode: '', newPassword: '', confirmation: '' },
  })
  const navigate = useNavigate()
  const mutations = useAuthMutations({
    setError: form.setError,
    onResetRequested: result => navigate(authPaths[result.selfService ? 'reset-password' : 'reset-help']),
    onResetComplete: () => navigate(authPaths['reset-complete'], { replace: true }),
  })
  const mutation = page === 'forgot-password' ? mutations.resetRequestMutation : mutations.resetPasswordMutation
  return { form, mutation, messages, submit: form.handleSubmit(values => { if (!mutation.isPending) mutation.mutate(values) }) }
}
