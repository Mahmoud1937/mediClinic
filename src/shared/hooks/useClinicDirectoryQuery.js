import { useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import useAuth from '../../features/auth/hooks/useAuth'
import { directoryQueryKey } from '../constants/clinicDirectoryData'
import { getClinicDirectory } from '../services/clinicDirectoryService'

export default function useClinicDirectoryQuery() {
  const {user}=useAuth()
  const client=useQueryClient()
  useEffect(()=>{
    const refresh=event=>{if(event.key===null||event.key?.startsWith('clinic-directory-preview-v1:'))void client.invalidateQueries({queryKey:directoryQueryKey})}
    window.addEventListener('storage',refresh)
    return()=>window.removeEventListener('storage',refresh)
  },[client])
  return useQuery({queryKey:[...directoryQueryKey,user?.clinicId],queryFn:getClinicDirectory,enabled:!!user,staleTime:30_000,retry:false})
}
