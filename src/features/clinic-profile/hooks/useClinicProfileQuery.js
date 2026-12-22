import {useEffect} from 'react'
import { useQuery,useQueryClient } from '@tanstack/react-query'
import { clinicProfileKey } from '../constants/clinicProfile'
import { getClinicProfile } from '../services/clinicProfileService'

export default function useClinicProfileQuery() {
  const client=useQueryClient()
  useEffect(()=>{const storage=event=>{if(event.key===null||event.key==='clinic-profile-preview-v1'||event.key?.startsWith('clinic-directory-preview-v1:'))void client.invalidateQueries({queryKey:clinicProfileKey})};window.addEventListener('storage',storage);const off=client.getQueryCache().subscribe(event=>{if(event.type==='updated'&&event.action.type==='success'&&event.query.queryKey[0]==='clinic-directory')void client.invalidateQueries({queryKey:clinicProfileKey})});return()=>{off();window.removeEventListener('storage',storage)}},[client])
  return useQuery({ queryKey: clinicProfileKey, queryFn: getClinicProfile, staleTime: 60_000 })
}
