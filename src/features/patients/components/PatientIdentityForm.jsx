import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import PatientIcon from './PatientIcon'
import {patientSchema} from '../schema/patientSchema'
import {savePatient} from '../services/patientsService'
import {usePatientMutation} from '../hooks/usePatients'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function PatientIdentityForm({patient,patients,t,onClose,onSaved}){
  const nextMrn='MRN-'+String(Math.max(0,...patients.map(item=>Number(item.mrn.replace('MRN-',''))||0))+1).padStart(6,'0')
  const form=useForm({resolver:zodResolver(patientSchema(t)),defaultValues:{name:patient?.name??'',mrn:patient?.mrn??nextMrn,gender:patient?.gender??'',birthDate:patient?.birthDate??'',phone:patient?.phone??'',nationalId:patient?.nationalId??'',passport:patient?.passport??'',photo:patient?.photo??''}})
  const mutation=usePatientMutation(savePatient,{setError:form.setError,onSuccess:onSaved})
  const field=(name,label,props={})=><DirectoryField control={form.control} name={name} label={t(label)} {...props}/>
  function photo(event){const file=event.target.files[0];if(!file)return;if(file.size>400*1024||!['image/png','image/jpeg','image/webp'].includes(file.type)){form.setError('photo',{message:t('photoHint')});return}const reader=new FileReader();reader.onload=()=>{form.setValue('photo',reader.result);form.clearErrors('photo')};reader.readAsDataURL(file)}
  return <DirectoryDialog title={t(patient?'personal':'register')} width={640} sheet={!!patient} onClose={onClose} onSubmit={form.handleSubmit(values=>mutation.mutate({id:patient?.id,values}))} actionLabel={t(patient?'save':'register')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <h3 className="patient-overline">{t('identity')}</h3><div className="directory-form-grid">{field('name','name',{autoFocus:true})}{field('mrn','mrn',{hint:t('mrnHint')})}{field('gender','gender',{options:[{value:'',label:t('notProvided')},'Female','Male']})}{field('birthDate','birthDate',{type:'date',max:new Date().toISOString().slice(0,10)})}</div>
    <h3 className="patient-overline">{t('contactSection')}</h3><div className="directory-form-grid">{field('phone','phone',{type:'tel',hint:t('phoneHint')})}{field('nationalId','nationalId',{inputMode:'numeric'})}{field('passport','passport')}
    <div className="directory-field"><label htmlFor="patient-photo">{t('photo')}</label><label className="patient-file-picker" htmlFor="patient-photo"><PatientIcon name="upload"/>{t('choosePhoto')}<input id="patient-photo" type="file" accept="image/png,image/jpeg,image/webp" onChange={photo}/></label><small>{form.formState.errors.photo?.message??t('photoHint')}</small></div></div>
    {mutation.isError&&<p className="directory-field-error" role="alert">{mutation.error.code==='patientValidation'?Object.values(mutation.error.fields)[0]:getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
