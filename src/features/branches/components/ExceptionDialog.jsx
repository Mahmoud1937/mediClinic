import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {exceptionSchema} from '../schema/branchSchema'
import useBranchMutation from '../hooks/useBranchMutation'
import {saveException} from '../services/branchesService'

export default function ExceptionDialog({branch,t,onClose,onSaved}){
  const form=useForm({resolver:zodResolver(exceptionSchema(t)),defaultValues:{type:'closed',reason:'',start:'',end:''}})
  const mutation=useBranchMutation(saveException,{setError:form.setError,onSuccess:onSaved})
  const submit=form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate({branchId:branch.id,values})})
  return <DirectoryDialog title={t('addException')} width={560} onClose={onClose} onSubmit={submit} actionLabel={mutation.isPending?t('saving'):t('saveException')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <DirectoryField control={form.control} name="type" label={t('type')} hint={t('typeHint')} options={[{value:'closed',label:t('closedType')},{value:'extra',label:t('extraType')}]}/>
    <DirectoryField control={form.control} name="reason" label={t('reason')} autoComplete="off"/>
    <div className="directory-form-grid">
      <DirectoryField control={form.control} name="start" label={t('starts')} type="datetime-local" dir="ltr"/>
      <DirectoryField control={form.control} name="end" label={t('ends')} type="datetime-local" dir="ltr"/>
    </div>
    {mutation.isError&&!mutation.error?.fields&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
