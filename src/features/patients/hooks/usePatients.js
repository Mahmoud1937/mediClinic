import {useEffect} from 'react'
import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query'
import {patientRecordsKey,hydratePatient} from '../constants/patientData'
import {getPatients} from '../services/patientsService'
import {appointmentRecordsKey,appointmentsStorageKey} from '../../appointments/constants/appointmentQueries'
import {visitsQueryKey} from '../../visits/constants/visits'
import handleMutationError from '../../../shared/utils/handleMutationError'

export default function usePatients(){
  const client=useQueryClient()
  useEffect(()=>{const refresh=event=>{if(event.key===null||event.key===appointmentsStorageKey)void client.invalidateQueries({queryKey:patientRecordsKey})};window.addEventListener('storage',refresh)
    const unsubscribe=client.getQueryCache().subscribe(event=>{if(event.type==='updated'&&event.action.type==='success'&&[appointmentRecordsKey[0],visitsQueryKey[0]].includes(event.query.queryKey[0]))void client.invalidateQueries({queryKey:patientRecordsKey})})
    return()=>{window.removeEventListener('storage',refresh);unsubscribe()}
  },[client])
  return useQuery({queryKey:patientRecordsKey,queryFn:getPatients,staleTime:30000,retry:false})
}
export function usePatientMutation(mutationFn,{onSuccess,setError}={}){
  const client=useQueryClient()
  return useMutation({mutationFn,onError:error=>{if(error.code==='patientValidation'&&setError){for(const [field,message] of Object.entries(error.fields))setError(field,{type:'server',message})}else handleMutationError(error,{setError})},onSuccess:({records,result})=>{records.patients=records.patients.map(hydratePatient);client.setQueryData(appointmentRecordsKey,records);client.setQueryData(visitsQueryKey,records);client.setQueryData(patientRecordsKey,records);onSuccess?.(result)}})
}
