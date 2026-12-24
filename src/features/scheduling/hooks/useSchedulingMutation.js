import { useMutation, useQueryClient } from '@tanstack/react-query'
import useAuth from '../../auth/hooks/useAuth'
import handleMutationError from '../../../shared/utils/handleMutationError'
import { schedulingKey } from '../constants/scheduling'
import { saveSchedulingSettings } from '../services/schedulingService'

export default function useSchedulingMutation(onSuccess, setError) {
  const client = useQueryClient()
  const { user } = useAuth()
  return useMutation({
    mutationFn: saveSchedulingSettings,
    onError: error => handleMutationError(error, { setError }),
    onSuccess: settings => {
      client.setQueryData([...schedulingKey, user.clinicId], settings)
      onSuccess?.(settings)
    },
  })
}
