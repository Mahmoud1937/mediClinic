import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { exampleEmail } from '../constants/authCopy'
import { authPaths } from '../constants/authRoutes'
import { testCredentials } from '../constants/testCredentials'

export default function useAuthPreview(page) {
  const navigate = useNavigate()
  const [email, setEmail] = useState(exampleEmail)
  const [remember, setRemember] = useState(false)
  const [resetError, setResetError] = useState(false)
  const [verified, setVerified] = useState(false)
  const isDemoAdmin = email.trim().toLowerCase() === exampleEmail

  useEffect(() => {
    if (page !== 'login-check') return
    const timer = setTimeout(() => setVerified(true), 1500)
    return () => clearTimeout(timer)
  }, [page])

  function signIn(event) {
    event.preventDefault()
    const password = new FormData(event.currentTarget).get('password')
    if (import.meta.env.DEV && email.trim().toLowerCase() === testCredentials.email && password === testCredentials.password) {
      navigate('/clinic/overview')
      return
    }
    setVerified(false)
    navigate(authPaths[isDemoAdmin ? 'login-check' : 'login-error'])
  }

  function requestReset(event) {
    event.preventDefault()
    setResetError(false)
    navigate(authPaths[isDemoAdmin ? 'reset-password' : 'reset-help'])
  }

  function finishReset(event) {
    event.preventDefault()
    const input = new FormData(event.currentTarget)
    const matches = input.get('newPassword') === input.get('confirmation')
    setResetError(!matches)
    if (matches) navigate(authPaths['reset-complete'])
  }

  return {
    email, setEmail, remember, setRemember, verified,
    resetError, clearResetError: () => setResetError(false),
    signIn, requestReset, finishReset,
  }
}
