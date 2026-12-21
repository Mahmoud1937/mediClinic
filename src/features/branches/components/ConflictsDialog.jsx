import {useMutation,useQueryClient} from '@tanstack/react-query'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import handleMutationError from '../../../shared/utils/handleMutationError'
import {directoryQueryKey} from '../../../shared/constants/clinicDirectoryData'
import {appointmentRecordsKey} from '../../appointments/constants/appointmentQueries'
import useAuth from '../../auth/hooks/useAuth'
import ImpactTable from './ImpactTable'
import {markConflictsForReschedule} from '../services/branchesService'

// Lists bookings that fall inside a closure and lets the admin flag them; nothing is cancelled here.
export default function ConflictsDialog({branch,exception,conflicts,patients,arabic,t,onClose,onSaved}){
  const client=useQueryClient(),{user}=useAuth()
  const mutation=useMutation({mutationFn:markConflictsForReschedule,onError:error=>handleMutationError(error),onSuccess:({directory,result})=>{
    client.setQueryData([...directoryQueryKey,user.clinicId],directory);void client.invalidateQueries({queryKey:appointmentRecordsKey});onSaved(result)}})
  const flaggable=conflicts.filter(item=>['pending','confirmed'].includes(item.status))
  const submit=event=>{event.preventDefault();if(!mutation.isPending)mutation.mutate({branchId:branch.id,exceptionId:exception.id,appointmentIds:flaggable.map(item=>item.id)})}
  return <DirectoryDialog title={t('conflictsTitle',{n:conflicts.length})} width={640} onClose={onClose} onSubmit={submit} actionLabel={flaggable.length?mutation.isPending?t('saving'):t('markResched',{n:flaggable.length}):undefined} cancelLabel={t('leaveThem')} closeLabel={t('close')} busy={mutation.isPending}>
    <div className="directory-alert directory-inactive-alert"><DirectoryIcon name="warning"/><div><strong>{t('conflictsNotice')}</strong><p>{t('conflictsBody')}</p></div></div>
    <ImpactTable appointments={conflicts} patients={patients} arabic={arabic} t={t}/>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
