import { useMutation, useQueryClient } from '@tanstack/react-query'
import { login, requestPasswordReset, resetPassword, logout } from '../services/authService'
import { saveSession } from '../utils/authSession'
import useAuth from './useAuth'
import AppError from '../../../shared/utils/AppError'
import handleMutationError from '../../../shared/utils/handleMutationError'

export default function useAuthMutations({ onLogin, onResetRequested, onResetComplete, setError } = {}) {
  const queryClient = useQueryClient()
  const auth = useAuth()
  const onError = error => handleMutationError(error, { setError })
  const loginMutation = useMutation({
    mutationFn: async values => {
      const session = await login(values)
      try { saveSession(session, values.remember) } catch { throw new AppError('storage') }
      return session
    },
    onSuccess: session => { queryClient.clear(); onLogin?.(session) }, onError,
  })
  const resetRequestMutation = useMutation({ mutationFn: requestPasswordReset, onSuccess: onResetRequested, onError })
  const resetPasswordMutation = useMutation({ mutationFn: resetPassword, onSuccess: () => { auth.logout(); onResetComplete?.() }, onError })
  const logoutMutation = useMutation({ mutationFn: logout, onSettled: () => auth.logout() })
  return { loginMutation, resetRequestMutation, resetPasswordMutation, logoutMutation }
}
