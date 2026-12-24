import {useMutation,useQueryClient} from '@tanstack/react-query'
import {directoryQueryKey} from '../../../shared/constants/clinicDirectoryData'
import useAuth from '../../auth/hooks/useAuth'
import handleMutationError from '../../../shared/utils/handleMutationError'
import {setSpecialtyEnabled,addClinicSpecialties} from '../services/specialtiesService'

export default function useSpecialtyMutation(onSuccess,setError,{batch=false}={}){
  const client=useQueryClient(),{user}=useAuth()
  return useMutation({mutationFn:batch?addClinicSpecialties:setSpecialtyEnabled,onError:error=>handleMutationError(error,{setError}),
    onSuccess:({directory,result})=>{client.setQueryData([...directoryQueryKey,user.clinicId],directory);onSuccess?.(result)}})
}
