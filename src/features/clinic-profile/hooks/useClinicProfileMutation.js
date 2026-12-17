import handleMutationError from '../../../shared/utils/handleMutationError'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { clinicProfileKey } from '../constants/clinicProfile'
import { updateClinicProfile } from '../services/clinicProfileService'

export default function useClinicProfileMutation(onSuccess, setError) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateClinicProfile,
    onError: error => handleMutationError(error, { setError }),
    onSuccess: profile => {
      queryClient.setQueryData(clinicProfileKey, profile)
      onSuccess(profile)
    },
  })
}
