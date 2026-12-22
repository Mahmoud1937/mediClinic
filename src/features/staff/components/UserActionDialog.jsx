import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {passwordSchema} from '../schema/staffSchema'
import {resetUserPassword,setUserActive} from '../services/staffService'
import useStaffMutation from '../hooks/useStaffMutation'

export default function UserActionDialog({action,user,t,onClose,onSaved}){
  const reset=action==='reset',form=useForm({resolver:reset?zodResolver(passwordSchema(t)):undefined,defaultValues:{password:'',confirmPassword:''}})
  const mutation=useStaffMutation(reset?resetUserPassword:setUserActive,{onSuccess:onSaved,setError:form.setError})
  const key=reset?'resetPassword':user.isActive?'deactivate':'reactivate'
  return <DirectoryDialog title={`${t(key)} ${user.name}${reset?'':'?'}`} width={reset?560:460} onClose={onClose} actionLabel={t(key)} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending} danger={!reset&&user.isActive} onSubmit={form.handleSubmit(values=>mutation.mutate(reset?{id:user.id,values}:{id:user.id,isActive:!user.isActive}))}>
    <p>{t(reset?'resetHint':user.isActive?'deactivateHint':'reactivateHint')}</p>
    {reset&&<div className="directory-form-grid">{['password','confirmPassword'].map(name=><DirectoryField key={name} control={form.control} name={name} type="password" autoComplete="new-password" label={t(name==='password'?'newPassword':'confirmNewPassword')} required autoFocus={name==='password'} disabled={mutation.isPending}/>)}</div>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
