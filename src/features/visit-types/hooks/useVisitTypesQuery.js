import { useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import useAuth from '../../auth/hooks/useAuth'
import { visitTypesKey, visitTypesStorageKey } from '../constants/visitTypes'
import { getVisitTypes } from '../services/visitTypesService'

export default function useVisitTypesQuery() {
  const { user } = useAuth()
  const client = useQueryClient()
  useEffect(() => {
    const refresh = event => {
      if (event.key === null || event.key?.startsWith(visitTypesStorageKey)) void client.invalidateQueries({ queryKey: visitTypesKey })
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [client])
  return useQuery({ queryKey: [...visitTypesKey, user?.clinicId], queryFn: getVisitTypes, enabled: !!user, retry: false })
}
