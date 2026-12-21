import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import useBranchMutation from '../hooks/useBranchMutation'

// Small destructive confirmation used for deleting an opening-hours range or an exception.
export default function ConfirmDeleteDialog({title,body,mutationFn,payload,t,onClose,onSaved}){
  const mutation=useBranchMutation(mutationFn,{onSuccess:onSaved})
  const submit=event=>{event.preventDefault();if(!mutation.isPending)mutation.mutate(payload)}
  return <DirectoryDialog title={title} width={480} onClose={onClose} onSubmit={submit} danger smallActions actionLabel={mutation.isPending?t('saving'):t('delete')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <p>{body}</p>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
