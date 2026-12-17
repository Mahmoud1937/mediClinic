import { useQuery } from '@tanstack/react-query'
import { clinicProfileKey } from '../constants/clinicProfile'
import { getClinicProfile } from '../services/clinicProfileService'

export default function useClinicProfileQuery() {
  return useQuery({ queryKey: clinicProfileKey, queryFn: getClinicProfile, staleTime: 60_000 })
}
