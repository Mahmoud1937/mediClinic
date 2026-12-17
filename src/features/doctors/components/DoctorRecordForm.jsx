import {useEffect} from 'react'
import {Controller} from 'react-hook-form'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import {countries,directoryYear} from '../../../shared/constants/clinicDirectoryData'
import useDoctorForm from '../hooks/useDoctorForm'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function DoctorRecordForm({kind,doctor,record,t,onClose,onSaved,previewErrors}){
  const {form,values,mutation,submit}=useDoctorForm({kind,doctor,record,t,onSuccess:onSaved,previewErrors})
  const {setValue}=form
  useEffect(()=>{if(kind==='experience'&&values.isCurrent)setValue('toYear','')},[kind,values.isCurrent,setValue])
  const years=[{value:'',label:t('none')},...Array.from({length:directoryYear-1899},(_,index)=>String(directoryYear-index))]
  return <DirectoryDialog title={t(kind==='education'?record?'editEducation':'addEducation':record?'editExperience':'addExperience')}
    onClose={onClose} onSubmit={submit} actionLabel={mutation.isPending?t('saving'):t('save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending} smallActions>
    {kind==='education'?<>
      <DirectoryField control={form.control} name="degree" label={t('degree')}/>
      <DirectoryField control={form.control} name="universityName" label={t('university')}/>
      <DirectoryField control={form.control} name="facultyName" label={t('faculty')}/>
      <div className="directory-form-grid"><DirectoryField control={form.control} name="graduationYear" label={t('graduation')} options={years}/>
        <DirectoryField control={form.control} name="country" label={t('country')} options={[{value:'',label:t('none')},...new Set([...countries,...(record?.country?[record.country]:[])])]}/></div>
    </>:<>
      <DirectoryField control={form.control} name="position" label={t('position')}/>
      <DirectoryField control={form.control} name="organizationName" label={t('organization')}/>
      <div className="directory-form-grid"><DirectoryField control={form.control} name="fromYear" label={t('fromYear')} options={years}/>
        <DirectoryField control={form.control} name="toYear" label={t('toYear')} options={years} disabled={values.isCurrent} hint={values.isCurrent?t('currentHint'):undefined}/></div>
      <Controller control={form.control} name="isCurrent" render={({field})=><label className="directory-checkbox"><input type="checkbox" checked={field.value} onChange={field.onChange} onBlur={field.onBlur}/>{t('currentPosition')}</label>}/>
      <DirectoryField control={form.control} name="description" label={t('description')} textarea rows={4}/>
    </>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
