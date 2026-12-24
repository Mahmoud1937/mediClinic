import { useMutation, useQueryClient } from '@tanstack/react-query'
import useAuth from '../../auth/hooks/useAuth'
import handleMutationError from '../../../shared/utils/handleMutationError'
import { visitTypesKey } from '../constants/visitTypes'

export default function useVisitTypesMutation(mutationFn, onSuccess, setError) {
  const client = useQueryClient()
  const { user } = useAuth()
  return useMutation({
    mutationFn,
    onError: error => handleMutationError(error, { setError }),
    onSuccess: data => {
      client.setQueryData([...visitTypesKey, user.clinicId], data)
      onSuccess?.(data)
    },
  })
}
