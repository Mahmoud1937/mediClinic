import { useMutation, useQueryClient } from '@tanstack/react-query'
import { directoryQueryKey } from '../../../shared/constants/clinicDirectoryData'
import useAuth from '../../auth/hooks/useAuth'
import handleMutationError from '../../../shared/utils/handleMutationError'

export default function useDoctorMutation(mutationFn,{onSuccess,setError}={}) {
  const client=useQueryClient()
  const {user}=useAuth()
  return useMutation({mutationFn,onError:error=>handleMutationError(error,{setError}),
    onSuccess:({directory,result})=>{client.setQueryData([...directoryQueryKey,user.clinicId],directory);onSuccess?.(result)}})
}
