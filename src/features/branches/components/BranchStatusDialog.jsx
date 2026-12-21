import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {useBranchStatusMutation} from '../hooks/useBranchMutation'

export default function BranchStatusDialog({directory,branch,arabic,t,onClose,onSaved}){
  const deactivating=branch.isActive
  const mutation=useBranchStatusMutation(onSaved)
  const staff=directory.users.filter(user=>user.isActive&&user.branches.includes(branch.name)).length
  const name=arabic?branch.nameAr:branch.name
  const submit=event=>{event.preventDefault();if(!mutation.isPending)mutation.mutate({id:branch.id,isActive:!deactivating})}
  return <DirectoryDialog title={t(deactivating?'deactivateTitle':'activateTitle')+' · '+name} width={480} onClose={onClose} onSubmit={submit}
    actionLabel={mutation.isPending?t('saving'):t(deactivating?'deactivate':'activate')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending} danger={deactivating}>
    <p>{t(deactivating?'deactivateBody':'activateBody')}</p>
    {deactivating&&staff>0&&<div className="directory-alert"><DirectoryIcon name="warning"/><div><strong>{staff} {t('staffStay')}</strong><p>{t('staffStayHint')}</p></div></div>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
