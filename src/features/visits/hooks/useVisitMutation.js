import {useMutation,useQueryClient} from '@tanstack/react-query'
import {visitsQueryKey} from '../constants/visits'
import {appointmentRecordsKey} from '../../appointments/constants/appointmentQueries'
import handleMutationError from '../../../shared/utils/handleMutationError'
export default function useVisitMutation(mutationFn,{onSuccess,setError,notify=false}={}){
  const client=useQueryClient()
  return useMutation({mutationFn,onError:error=>handleMutationError(error,{setError,notify}),
    onSuccess:({records,result})=>{client.setQueryData(visitsQueryKey,records);client.setQueryData(appointmentRecordsKey,records);onSuccess?.(result)}})
}
