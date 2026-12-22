import handleMutationError from '../../../shared/utils/handleMutationError'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { clinicProfileKey } from '../constants/clinicProfile'
import { updateClinicProfile,setupClinicProfile } from '../services/clinicProfileService'

export default function useClinicProfileMutation(onSuccess, setError,setup=false) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: setup?setupClinicProfile:updateClinicProfile,
    onError: error => handleMutationError(error, { setError }),
    onSuccess: profile => {
      queryClient.setQueryData(clinicProfileKey, profile)
      void queryClient.invalidateQueries({queryKey:['clinic-directory']})
      void queryClient.invalidateQueries({queryKey:['branch-access']})
      onSuccess(profile)
    },
  })
}
