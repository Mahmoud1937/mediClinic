import useBranch from '../../auth/hooks/useBranch'
import {scopeEncounterRecords} from '../../auth/utils/branchAccess'
import {useEffect} from 'react'
import {useQuery,useQueryClient} from '@tanstack/react-query'
import {visitsQueryKey} from '../constants/visits'
import {getVisitRecords} from '../services/visitsService'
import {appointmentsStorageKey} from '../../appointments/constants/appointmentQueries'

export default function useVisitsQuery(){
  const client=useQueryClient()
  const {activeBranch}=useBranch()
  useEffect(()=>{const refresh=event=>{if(event.key===appointmentsStorageKey||event.key===null)void client.invalidateQueries({queryKey:visitsQueryKey})};window.addEventListener('storage',refresh);return()=>window.removeEventListener('storage',refresh)},[client])
  return useQuery({queryKey:visitsQueryKey,queryFn:getVisitRecords,staleTime:30_000,retry:false, select:records=>scopeEncounterRecords(records,activeBranch?.name)})
}
