import useAuth from './useAuth'
export default function usePermission(permission) { return useAuth().hasPermission(permission) }
