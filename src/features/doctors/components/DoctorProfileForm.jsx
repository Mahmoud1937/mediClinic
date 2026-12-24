import {useTranslation} from 'react-i18next'
import {Controller} from 'react-hook-form'
import {Link} from 'react-router-dom'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import {academicTitles,clinicalRanks,doctorUser} from '../../../shared/constants/clinicDirectoryData'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import useDoctorForm from '../hooks/useDoctorForm'

export default function DoctorProfileForm({directory,doctor,t,onClose,onSaved,previewErrors}){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar')
  const {form,mutation,submit}=useDoctorForm({doctor,t,onSuccess:onSaved,previewErrors})
  const user=doctor?doctorUser(directory,doctor):null
  const available=directory.specialties.filter(item=>item.isEnabled||item.id===doctor?.specialtyId)
  const select={value:'',label:t('select')}
  return <DirectoryDialog sheet={!doctor} title={doctor?t('edit'):t('create')} onClose={onClose} onSubmit={submit}
    actionLabel={mutation.isPending?t('saving'):doctor?t('saveChanges'):t('save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    {doctor?<div className="directory-readonly"><strong>{t('userAccount')}</strong><p>{arabic?user.nameAr:user.name} · {user.email}</p></div>:
      <><h3 className="doctor-overline">{t('accountDetails')}</h3>
      <DirectoryField control={form.control} name="name" label={t('fullName')} autoComplete="name" autoFocus required/>
      <div className="directory-form-grid"><DirectoryField control={form.control} name="email" label={t('email')} type="email" autoComplete="email" hint={t('emailHint')} required/><DirectoryField control={form.control} name="phone" label={t('phone')} type="tel" autoComplete="tel"/></div>
      <DirectoryField control={form.control} name="roleId" label={t('role')} options={[{value:'doctor',label:t('Doctor')}]} disabled/>
      <hr/><h3 className="doctor-overline">{t('doctorDetails')}</h3><p className="directory-muted">{t('doctorDetailsHint')}</p></>}
    <div className="directory-form-grid">
      <DirectoryField control={form.control} name="specialtyId" label={t('specialty')} options={[select,...available.map(item=>({value:item.id,label:arabic?item.nameAr:item.name}))]} hint={<>{t('specialtyHint')} <Link to="/clinic/specialties">{t('goSpecialties')}</Link></>}/>
      <DirectoryField control={form.control} name="clinicalRank" label={t('clinicalRank')} options={[select,...clinicalRanks.map(value=>({value,label:t(value)}))]}/>
      <DirectoryField control={form.control} name="academicTitle" label={t('academicTitle')} options={[{value:'',label:t('none')},...academicTitles.map(value=>({value,label:t(value)}))]}/>
      <DirectoryField control={form.control} name="licenseNumber" label={t('license')}/>
    </div>
    <DirectoryField control={form.control} name="bio" label={t('bioOptional')} textarea rows={4}/>
    {!doctor&&<><hr/><h3 className="doctor-overline">{t('passwordSection')}</h3><div className="directory-form-grid">
      <DirectoryField control={form.control} name="password" label={t('password')} type="password" autoComplete="new-password" hint={t('passwordHint')} required/>
      <DirectoryField control={form.control} name="confirmPassword" label={t('confirmPassword')} type="password" autoComplete="new-password" required/>
    </div><hr/><h3 className="doctor-overline">{t('branchSection')}</h3><p>{t('assignBranches')}</p>
      <Controller control={form.control} name="branches" render={({field,fieldState})=><><div className="doctor-branch-checkboxes">{directory.branches.map(branch=><label className="directory-checkbox" key={branch.id}><input type="checkbox" disabled={!branch.isActive||mutation.isPending} checked={field.value.includes(branch.name)} onChange={event=>field.onChange(event.target.checked?[...field.value,branch.name]:field.value.filter(name=>name!==branch.name))}/>{arabic?branch.nameAr||branch.name:branch.name}{!branch.isActive&&` (${t('inactive')})`}</label>)}</div>{fieldState.error&&<p className="directory-field-error" role="alert">{fieldState.error.message}</p>}</>}/><p className="directory-muted">{t('branchHint')}</p></>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
