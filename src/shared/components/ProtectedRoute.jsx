import { Navigate, Outlet, useLocation, useMatches } from 'react-router-dom'
import AccessDeniedPage from './AccessDeniedPage'
import useBranch from '../../features/auth/hooks/useBranch'
import {branchSelectionPath} from '../../features/auth/utils/branchAccess'
import useAuth from '../../features/auth/hooks/useAuth'
import { authPaths } from '../../features/auth/constants/authRoutes'

export default function ProtectedRoute() {
  const { isAuthenticated, hasPermission } = useAuth()
  const branch = useBranch()
  const location = useLocation()
  const permissions = useMatches().flatMap(match => match.handle?.permissions ?? [])
  if(isAuthenticated&&!branch.clinicWide&&(branch.isPending||branch.isError||branch.needsBranch))return <Navigate to={branchSelectionPath} state={{from:location.pathname+location.search}} replace/>
  return isAuthenticated ? permissions.every(hasPermission) ? <Outlet /> : <AccessDeniedPage /> : <Navigate to={authPaths.login} state={{ from: location.pathname + location.search }} replace />
}
