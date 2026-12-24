import { useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import useAuth from '../../auth/hooks/useAuth'
import { schedulingKey, schedulingStorageKey } from '../constants/scheduling'
import { getSchedulingSettings } from '../services/schedulingService'

export default function useSchedulingQuery() {
  const { user } = useAuth()
  const client = useQueryClient()
  useEffect(() => {
    const refresh = event => {
      if (event.key === null || event.key?.startsWith(schedulingStorageKey)) void client.invalidateQueries({ queryKey: schedulingKey })
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [client])
  return useQuery({ queryKey: [...schedulingKey, user?.clinicId], queryFn: getSchedulingSettings, enabled: !!user, retry: false })
}
