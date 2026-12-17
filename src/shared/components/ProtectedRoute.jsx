import { Navigate, Outlet, useLocation, useMatches } from 'react-router-dom'
import AccessDeniedPage from './AccessDeniedPage'
import useAuth from '../../features/auth/hooks/useAuth'
import { authPaths } from '../../features/auth/constants/authRoutes'

export default function ProtectedRoute() {
  const { isAuthenticated, hasPermission } = useAuth()
  const location = useLocation()
  const permissions = useMatches().flatMap(match => match.handle?.permissions ?? [])
  return isAuthenticated ? permissions.every(hasPermission) ? <Outlet /> : <AccessDeniedPage /> : <Navigate to={authPaths.login} state={{ from: location.pathname + location.search }} replace />
}
