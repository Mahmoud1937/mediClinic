import { useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import useAuth from '../../auth/hooks/useAuth'
import { onlineBookingKey, onlineBookingStorageKey } from '../constants/onlineBooking'
import { getOnlineBookingSettings } from '../services/onlineBookingService'

export default function useOnlineBookingQuery() {
  const { user } = useAuth()
  const client = useQueryClient()
  useEffect(() => {
    const refresh = event => {
      if (event.key === null || event.key?.startsWith(onlineBookingStorageKey)) void client.invalidateQueries({ queryKey: onlineBookingKey })
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [client])
  return useQuery({ queryKey: [...onlineBookingKey, user?.clinicId], queryFn: getOnlineBookingSettings, enabled: !!user, retry: false })
}
