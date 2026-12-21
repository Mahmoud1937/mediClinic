import {visitsQueryKey} from '../../visits/constants/visits'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { appointmentRecordsKey } from '../constants/appointmentQueries'
import { bookAppointment, performAppointmentAction, updateAppointmentInsurance } from '../services/appointmentsService'
import handleMutationError from '../../../shared/utils/handleMutationError'

export default function useAppointmentMutations({ onSuccess, setError, notify = false } = {}) {
  const queryClient = useQueryClient()
  const options = {
    onSuccess: ({ records, result }) => { queryClient.setQueryData(appointmentRecordsKey, records); queryClient.setQueryData(visitsQueryKey, records); onSuccess?.(result) },
    onError: error => handleMutationError(error, { setError, notify }),
  }
  return {
    insuranceMutation: useMutation({mutationFn:updateAppointmentInsurance,...options}),
    bookingMutation: useMutation({ mutationFn: bookAppointment, ...options }),
    actionMutation: useMutation({ mutationFn: performAppointmentAction, ...options }),
  }
}
