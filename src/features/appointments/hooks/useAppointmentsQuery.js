import useBranch from '../../auth/hooks/useBranch'
import {scopeEncounterRecords} from '../../auth/utils/branchAccess'
import { useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { appointmentRecordsKey, appointmentsStorageKey } from '../constants/appointmentQueries'
import { getAppointmentRecords } from '../services/appointmentsService'

export default function useAppointmentsQuery() {
  const queryClient = useQueryClient()
  const {activeBranch}=useBranch()
  useEffect(() => {
    const refresh = event => { if (event.key === appointmentsStorageKey || event.key === null) void queryClient.invalidateQueries({ queryKey: appointmentRecordsKey }) }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [queryClient])
  return useQuery({ queryKey: appointmentRecordsKey, queryFn: getAppointmentRecords, staleTime: 30_000, retry: false, select:records=>scopeEncounterRecords(records,activeBranch?.name) })
}
