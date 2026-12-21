import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {userName} from '../../staff/constants/staffData'
import {createBranchSchema} from '../schema/branchSchema'
import {useSaveBranchMutation} from '../hooks/useBranchMutation'

export default function BranchDialog({directory,branch,arabic,t,onClose,onSaved}){
  const editing=!!branch
  const form=useForm({resolver:zodResolver(createBranchSchema(t)),defaultValues:{name:branch?.name??'',nameAr:branch?.nameAr??'',code:branch?.code??'',address:branch?.address??'',phone:branch?.phone??'',managerId:branch?.managerId??''}})
  const mutation=useSaveBranchMutation(onSaved,form.setError)
  const managers=directory.users.filter(user=>user.roleId==='branch-manager'&&(user.isActive||user.id===branch?.managerId))
  const submit=form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate({id:branch?.id,values})})
  return <DirectoryDialog title={t(editing?'editTitle':'createTitle')} width={560} onClose={onClose} onSubmit={submit}
    actionLabel={mutation.isPending?t('saving'):t('save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <div className="directory-form-grid">
      <DirectoryField control={form.control} name="name" label={t('name')} disabled={editing} hint={editing?undefined:t('nameHint')} autoComplete="off"/>
      <DirectoryField control={form.control} name="nameAr" label={t('nameAr')} dir="rtl" autoComplete="off"/>
    </div>
    <div className="directory-form-grid">
      <DirectoryField control={form.control} name="code" label={t('codeLabel')} disabled={editing} hint={editing?undefined:t('codeHint')} autoComplete="off"/>
      <DirectoryField control={form.control} name="phone" label={t('phone')} type="tel" autoComplete="tel"/>
    </div>
    <DirectoryField control={form.control} name="address" label={t('address')} textarea rows={2}/>
    <DirectoryField control={form.control} name="managerId" label={t('managerLabel')} hint={t('managerHint')}
      options={[{value:'',label:t('chooseManager')},...managers.map(user=>({value:user.id,label:userName(user,arabic)+(user.isActive?'':' ('+t('inactive')+')'),disabled:!user.isActive}))]}/>
    {mutation.isError&&!Object.keys(mutation.error?.fields??{}).length&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
