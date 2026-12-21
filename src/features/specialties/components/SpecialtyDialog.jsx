import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {createSpecialtySchema} from '../schema/specialtySchema'
import useSpecialtyMutation from '../hooks/useSpecialtyMutation'

export default function SpecialtyDialog({directory,specialty,arabic,t,onClose,onSaved}){
  const disabling=!!specialty?.isEnabled
  const form=useForm({resolver:zodResolver(createSpecialtySchema(t)),defaultValues:{specialtyId:specialty?.id??'',isNew:!disabling,name:'',nameAr:'',code:''}})
  const mutation=useSpecialtyMutation(onSaved,form.setError)
  const count=specialty?directory.doctors.filter(doctor=>doctor.isActive&&doctor.specialtyId===specialty.id).length:0
  const name=specialty?(arabic?specialty.nameAr||specialty.name:specialty.name):''
  const submit=form.handleSubmit(data=>{if(!mutation.isPending)mutation.mutate({...data,isEnabled:!disabling})})
  return <DirectoryDialog title={disabling?(arabic?'إزالة '+name+'؟':'Remove '+name+'?'):t('enableTitle')} width={disabling?480:560} onClose={onClose} onSubmit={submit}
    actionLabel={mutation.isPending?t('saving'):t(disabling?'disable':'save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending} danger={disabling}>
    {disabling?<><p>{t('disableBody')}</p>{count>0&&<div className="directory-alert"><DirectoryIcon name="warning"/><div><strong>{count} {t(count===1?'doctorStays':'doctorsStay')}</strong><p>{t('profilesStay')}</p></div></div>}</>:<>
      <><div className="directory-form-grid"><DirectoryField control={form.control} name="name" label={t('nameEnglish')} autoFocus/><DirectoryField control={form.control} name="nameAr" label={t('nameArabic')} dir="rtl"/></div><DirectoryField control={form.control} name="code" label={t('shortCode')} placeholder="SPOR" hint={t('codeHint')}/></>
    </>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
