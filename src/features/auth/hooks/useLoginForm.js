import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocation, useNavigate } from 'react-router-dom'
import { exampleEmail } from '../constants/authCopy'
import { authPaths } from '../constants/authRoutes'
import { createAuthSchemas } from '../schema/authSchema'
import { authValidationCopy } from '../constants/authValidationCopy'
import useAuth from './useAuth'
import useAuthMutations from './useAuthMutations'

export default function useLoginForm(page, arabic) {
  const messages = authValidationCopy[arabic ? 'ar' : 'en']
  const schema = useMemo(() => createAuthSchemas(messages).login, [messages])
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { email: exampleEmail, password: '', remember: false } })
  const navigate = useNavigate()
  const location = useLocation()
  const auth = useAuth()
  const requested = location.state?.from
  const destination = typeof requested === 'string' && requested.startsWith('/clinic/') ? requested : '/clinic/overview'
  const { loginMutation } = useAuthMutations({
    setError: form.setError, onLogin: () => navigate(authPaths['login-check'], { replace: true, state: { from: destination } }),
  })
  useEffect(() => {
    if (page !== 'login-check') return
    if (!auth.isAuthenticated) { navigate(authPaths.login, { replace: true }); return }
    const timer = setTimeout(() => navigate(destination, { replace: true }), 350)
    return () => clearTimeout(timer)
  }, [page, auth.isAuthenticated, navigate, destination])
  const submit = form.handleSubmit(values => { if (!loginMutation.isPending) loginMutation.mutate(values) })
  return { form, submit, mutation: loginMutation, messages }
}
