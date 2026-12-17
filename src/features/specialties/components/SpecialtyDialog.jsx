import {useForm,useWatch} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {createSpecialtySchema} from '../schema/specialtySchema'
import useSpecialtyMutation from '../hooks/useSpecialtyMutation'

export default function SpecialtyDialog({directory,specialty,arabic,t,onClose,onSaved}){
  const disabling=specialty?.isEnabled
  const available=directory.specialties.filter(item=>!item.isEnabled)
  const form=useForm({resolver:zodResolver(createSpecialtySchema(t)),defaultValues:{specialtyId:specialty?.id??available[0]?.id??''}})
  const selected=useWatch({control:form.control,name:'specialtyId'})
  const mutation=useSpecialtyMutation(onSaved,form.setError)
  const count=specialty?directory.doctors.filter(doctor=>doctor.isActive&&doctor.specialtyId===specialty.id).length:0
  const name=specialty?(arabic?specialty.nameAr:specialty.name):''
  const submit=form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate({...values,isEnabled:!disabling})})
  return <DirectoryDialog title={disabling?(arabic?'إيقاف '+name+'؟':'Disable '+name+'?'):t('enableTitle')} width={disabling?480:520} onClose={onClose} onSubmit={submit}
    actionLabel={!disabling&&!available.length?undefined:mutation.isPending?t('saving'):t(disabling?'disable':'enable')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending} danger={disabling}>
    <p>{t(disabling?'disableBody':'enableBody')}</p>
    {disabling?count>0&&<div className="directory-alert"><DirectoryIcon name="warning"/><div><strong>{count} {t('doctorsStay')}</strong><p>{t('profilesStay')}</p></div></div>:
      !available.length?<p>{t('noDisabled')}</p>:<>
        <DirectoryField control={form.control} name="specialtyId" label={t('specialty')} options={available.map(item=>({value:item.id,label:(arabic?item.nameAr:item.name)+' · '+item.code}))}/>
        <div className="specialty-options" role="listbox" aria-label={t('specialty')}>{available.map(item=><button key={item.id} type="button" role="option" aria-selected={selected===item.id} onClick={()=>form.setValue('specialtyId',item.id)}><strong>{arabic?item.nameAr:item.name}</strong><span>{item.code}</span></button>)}</div>
      </>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
