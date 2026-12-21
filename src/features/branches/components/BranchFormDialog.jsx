import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {createBranchSchema} from '../schema/branchSchema'
import useBranchMutation from '../hooks/useBranchMutation'
import {createBranch,updateBranch} from '../services/branchesService'

export default function BranchFormDialog({branch,t,onClose,onSaved}){
  const editing=!!branch
  const form=useForm({resolver:zodResolver(createBranchSchema(t)),defaultValues:{name:branch?.name??'',phone:branch?.phone??'',address:branch?.address??''}})
  const mutation=useBranchMutation(editing?updateBranch:createBranch,{setError:form.setError,onSuccess:onSaved})
  const submit=form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate(editing?{branchId:branch.id,values}:values)})
  return <DirectoryDialog title={editing?t('editTitle'):t('create')} onClose={onClose} onSubmit={submit} actionLabel={mutation.isPending?t('saving'):editing?t('save'):t('create')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    {!editing&&<p>{t('createHint')}</p>}
    <div className="directory-form-grid">
      <DirectoryField control={form.control} name="name" label={t('name')} placeholder={t('name')} autoComplete="off"/>
      <DirectoryField control={form.control} name="phone" label={t('phone')} placeholder="+20 2 2555 1234" type="tel" dir="ltr"/>
      <div className="branch-span"><DirectoryField control={form.control} name="address" label={t('address')} placeholder={t('optional')}/></div>
    </div>
    {mutation.isError&&!mutation.error?.fields&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
