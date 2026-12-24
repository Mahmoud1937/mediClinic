import {useMutation,useQueryClient} from '@tanstack/react-query'
import useAuth from '../../auth/hooks/useAuth'
import {directoryQueryKey} from '../../../shared/constants/clinicDirectoryData'
import handleMutationError from '../../../shared/utils/handleMutationError'
export default function useServiceMutation(fn,{onSuccess,setError}={}){
  const client=useQueryClient(),{user}=useAuth()
  return useMutation({mutationFn:fn,onError:error=>handleMutationError(error,{setError}),onSuccess:({directory,result})=>{client.setQueryData([...directoryQueryKey,user.clinicId],directory);onSuccess?.(result)}})
}
