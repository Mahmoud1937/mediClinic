import usePermission from '../hooks/usePermission'
import AccessDeniedPage from '../../../shared/components/AccessDeniedPage'
export default function PermissionRoute({ permission, children }) {
  return usePermission(permission) ? children : <AccessDeniedPage />
}
