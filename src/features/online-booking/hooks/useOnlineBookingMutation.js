import { useMutation, useQueryClient } from '@tanstack/react-query'
import useAuth from '../../auth/hooks/useAuth'
import handleMutationError from '../../../shared/utils/handleMutationError'
import { onlineBookingKey } from '../constants/onlineBooking'
import { saveOnlineBookingSettings } from '../services/onlineBookingService'

export default function useOnlineBookingMutation(onSuccess, setError) {
  const client = useQueryClient()
  const { user } = useAuth()
  return useMutation({
    mutationFn: saveOnlineBookingSettings,
    onError: error => handleMutationError(error, { setError }),
    onSuccess: settings => {
      client.setQueryData([...onlineBookingKey, user.clinicId], settings)
      onSuccess?.(settings)
    },
  })
}
