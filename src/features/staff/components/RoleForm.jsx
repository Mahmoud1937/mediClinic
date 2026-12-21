import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {roleSchema} from '../schema/staffSchema'
import {saveRole} from '../services/staffService'
import useStaffMutation from '../hooks/useStaffMutation'

export default function RoleForm({role,t,onClose,onSaved}){
  const form=useForm({resolver:zodResolver(roleSchema(t)),defaultValues:{name:role?.name??'',code:role?.code??''}})
  const mutation=useStaffMutation(saveRole,{onSuccess:onSaved,setError:form.setError})
  return <DirectoryDialog title={t(role?'edit':'createRole')} width={560} onClose={onClose} onSubmit={form.handleSubmit(values=>mutation.mutate({id:role?.id,values}))} actionLabel={t('save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <div className="directory-form-grid"><DirectoryField control={form.control} name="name" label={t('roleName')} autoFocus/><DirectoryField control={form.control} name="code" label={t('code')} hint={t('codeHint')}/></div>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
