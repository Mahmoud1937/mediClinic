import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { AuthContext } from './AuthContext'
import { clearSession, getSessionSnapshot, subscribeSession } from '../utils/authSession'

export default function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const session = useSyncExternalStore(subscribeSession, getSessionSnapshot, () => null)
  const logout = useCallback(() => { clearSession(); void queryClient.cancelQueries(); queryClient.clear() }, [queryClient])
  useEffect(() => {
    if (!session) { void queryClient.cancelQueries(); queryClient.clear(); return }
    const timeout = setTimeout(logout, Math.max(0, session.expiresAt - Date.now()))
    return () => clearTimeout(timeout)
  }, [session, logout, queryClient])
  const value = useMemo(() => ({
    session, user: session?.user ?? null, isAuthenticated: !!session,
    hasPermission: permission => !!session && session.user.permissions.includes(permission),
    logout,
  }), [session, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
