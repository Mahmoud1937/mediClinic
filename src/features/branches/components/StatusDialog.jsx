import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import ImpactTable from './ImpactTable'
import {branchAppointments,managerOf,userDisplay} from '../constants/branchesData'
import useBranchMutation from '../hooks/useBranchMutation'
import {setBranchActive} from '../services/branchesService'

export default function StatusDialog({directory,branch,records,arabic,t,onClose,onSaved}){
  const reactivating=!branch.isActive,future=reactivating||!records?[]:branchAppointments(records,branch),manager=managerOf(directory,branch)
  const mutation=useBranchMutation(setBranchActive,{onSuccess:onSaved})
  const submit=event=>{event.preventDefault();if(!mutation.isPending)mutation.mutate({branchId:branch.id,isActive:reactivating})}
  return <DirectoryDialog title={t(reactivating?'reactivateTitle':'deactivateTitle',{name:branch.name})} width={reactivating?480:640} onClose={onClose} onSubmit={submit} danger={!reactivating}
    actionLabel={mutation.isPending?t('saving'):t(reactivating?'reactivate':'deactivateBranch')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <p>{t(reactivating?'reactivateBody':'deactivateBody')}</p>
    {!reactivating&&manager&&<div className="directory-alert"><DirectoryIcon name="info"/><p>{t('managerLinked',{name:userDisplay(manager,arabic)})}</p></div>}
    {future.length>0&&<><div className="directory-alert directory-inactive-alert"><DirectoryIcon name="warning"/><div><strong>{t('futureAppts',{n:future.length})}</strong><p>{t('futureApptsBody')}</p></div></div>
      <ImpactTable appointments={future} patients={records.patients} arabic={arabic} t={t}/></>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
