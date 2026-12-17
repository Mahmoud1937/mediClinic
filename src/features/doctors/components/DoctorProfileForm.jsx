import {useTranslation} from 'react-i18next'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import {academicTitles,clinicalRanks,doctorUser,eligibleDoctorUsers} from '../../../shared/constants/clinicDirectoryData'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import useDoctorForm from '../hooks/useDoctorForm'

export default function DoctorProfileForm({directory,doctor,t,onClose,onSaved,previewErrors}){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar')
  const {form,mutation,submit}=useDoctorForm({doctor,t,onSuccess:onSaved,previewErrors})
  const user=doctor?doctorUser(directory,doctor):null
  const available=directory.specialties.filter(item=>item.isEnabled||item.id===doctor?.specialtyId)
  const select={value:'',label:t('select')}
  return <DirectoryDialog sheet title={doctor?t('edit'):t('create')} onClose={onClose} onSubmit={submit}
    actionLabel={mutation.isPending?t('saving'):doctor?t('saveChanges'):t('save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    {doctor?<div className="directory-readonly"><strong>{t('userAccount')}</strong><p>{arabic?user.nameAr:user.name} · {user.email}</p></div>:
      <DirectoryField control={form.control} name="userId" label={t('user')} options={[select,...eligibleDoctorUsers(directory).map(item=>({value:item.id,label:(arabic?item.nameAr:item.name)+' · '+item.email}))]} hint={t('userHint')}/>}
    <div className="directory-form-grid">
      <DirectoryField control={form.control} name="specialtyId" label={t('specialty')} options={[select,...available.map(item=>({value:item.id,label:arabic?item.nameAr:item.name}))]} hint={t('specialtyHint')}/>
      <DirectoryField control={form.control} name="clinicalRank" label={t('clinicalRank')} options={[select,...clinicalRanks.map(value=>({value,label:t(value)}))]}/>
      <DirectoryField control={form.control} name="academicTitle" label={t('academicTitle')} options={[{value:'',label:t('none')},...academicTitles.map(value=>({value,label:t(value)}))]}/>
      <DirectoryField control={form.control} name="licenseNumber" label={t('license')}/>
    </div>
    <DirectoryField control={form.control} name="bio" label={t('bioOptional')} textarea rows={4}/>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
