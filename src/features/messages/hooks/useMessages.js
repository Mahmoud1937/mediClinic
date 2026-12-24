import {useEffect} from 'react'
import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query'
import {getMessages,messageKey,getMessageStaffRecipients} from '../services/messagesService'
import useAuth from '../../auth/hooks/useAuth'
import {appointmentRecordsKey,appointmentsStorageKey} from '../../appointments/constants/appointmentQueries'
import {visitsQueryKey} from '../../visits/constants/visits'
import {patientRecordsKey} from '../../patients/constants/patientData'
export default function useMessages(){const client=useQueryClient();useEffect(()=>{const storage=event=>{if(event.key===null||event.key===appointmentsStorageKey)void client.invalidateQueries({queryKey:messageKey})};window.addEventListener('storage',storage);const off=client.getQueryCache().subscribe(event=>{if(event.type==='updated'&&event.action.type==='success'&&[appointmentRecordsKey[0],patientRecordsKey[0]].includes(event.query.queryKey[0]))void client.invalidateQueries({queryKey:messageKey})});return()=>{off();window.removeEventListener('storage',storage)}},[client]);return useQuery({queryKey:messageKey,queryFn:getMessages,retry:false,staleTime:30000})}
export function useMessageMutation(fn,onSuccess){const client=useQueryClient();return useMutation({mutationFn:fn,onSuccess:({records,result})=>{client.setQueryData(appointmentRecordsKey,records);client.setQueryData(visitsQueryKey,records);void client.invalidateQueries({queryKey:patientRecordsKey});client.setQueryData(messageKey,records);onSuccess?.(result)}})}
export function useMessageStaffRecipients(enabled){
  const {user}=useAuth(),client=useQueryClient()
  useEffect(()=>{
    const refresh=event=>{if(event.key===null||event.key?.startsWith('clinic-directory-preview-v1:'))void client.invalidateQueries({queryKey:['message-staff-recipients']})}
    const off=client.getQueryCache().subscribe(event=>{if(event.type==='updated'&&event.action.type==='success'&&event.query.queryKey[0]==='clinic-directory')void client.invalidateQueries({queryKey:['message-staff-recipients']})})
    window.addEventListener('storage',refresh);return()=>{off();window.removeEventListener('storage',refresh)}
  },[client])
  return useQuery({queryKey:['message-staff-recipients',user?.clinicId],queryFn:getMessageStaffRecipients,enabled:!!user&&enabled,retry:false,staleTime:30000})
}
