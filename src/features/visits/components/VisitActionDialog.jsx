import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import useVisitMutation from '../hooks/useVisitMutation'
import {transitionVisit} from '../services/visitsService'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
export default function VisitActionDialog({visit,action,t,onClose,onSaved}){
  const mutation=useVisitMutation(transitionVisit,{onSuccess:onSaved})
  return <DirectoryDialog title={t(action==='complete'?'confirmComplete':'confirmCancel')} width={560} onClose={onClose} cancelLabel={t('cancel')} closeLabel={t('close')}
    actionLabel={mutation.isPending?t('saving'):t(action==='complete'?'complete':'cancelVisit')} danger={action==='cancel'} busy={mutation.isPending}
    onSubmit={event=>{event.preventDefault();if(!mutation.isPending)mutation.mutate({id:visit.id,action})}}>
    <p>{t(action==='complete'?'completeHint':'cancelHint')}</p>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
