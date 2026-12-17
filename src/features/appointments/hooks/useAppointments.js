import useAppointmentsQuery from './useAppointmentsQuery'
export default function useAppointments() {
  const query = useAppointmentsQuery()
  return { ...query, appointments: query.data?.appointments ?? [], patients: query.data?.patients ?? [] }
}
