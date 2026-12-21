import {useMutation,useQueryClient} from '@tanstack/react-query'
import {directoryQueryKey} from '../../../shared/constants/clinicDirectoryData'
import {appointmentRecordsKey} from '../../appointments/constants/appointmentQueries'
import useAuth from '../../auth/hooks/useAuth'
import handleMutationError from '../../../shared/utils/handleMutationError'

export default function useBranchMutation(mutationFn,{onSuccess,setError,touchAppointments=false}={}){
  const client=useQueryClient(),{user}=useAuth()
  return useMutation({mutationFn,onError:error=>handleMutationError(error,{setError}),onSuccess:({directory,result})=>{
    client.setQueryData([...directoryQueryKey,user.clinicId],directory)
    if(touchAppointments)void client.invalidateQueries({queryKey:appointmentRecordsKey})
    onSuccess?.(result)
  }})
}
