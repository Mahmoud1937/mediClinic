import {Link,useNavigate} from 'react-router-dom'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import ClinicButton from '../../../shared/components/ClinicButton'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {doctorUser,doctorSpecialty} from '../../../shared/constants/clinicDirectoryData'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import {doctorTabs,scheduleHours} from '../constants/doctorScheduleData'

export default function DoctorHero({directory,doctor,tab,arabic,t,onEdit,onStatus}){
  const navigate=useNavigate()
  const user=doctorUser(directory,doctor),specialty=doctorSpecialty(directory,doctor)
  const name=arabic?user.nameAr:user.name
  const initials=name.replace(/^(Dr\.\s*|د\.\s*)/,'').split(' ').slice(0,2).map(word=>word[0]).join('')
  return <section className="doctor-hero"><div className="doctor-banner"/><div className="doctor-hero-body">
    <span className="doctor-avatar">{initials}</span>
    <div className="doctor-hero-copy"><div className="doctor-name"><h1>{name}</h1><DirectoryBadge active={doctor.isActive}>{t(doctor.isActive?'active':'inactive')}</DirectoryBadge></div>
      <p>{arabic?specialty.nameAr:specialty.name} · {t(doctor.clinicalRank)}</p>
      <div className="doctor-meta"><span><DirectoryIcon name="pin"/>{user.branches.join(', ')||'—'}</span><span><DirectoryIcon name="hoursTab"/>{scheduleHours(doctor)} {t('weekHours')}</span></div>
    </div>
    <div className="doctor-hero-actions"><div className="doctor-switch"><DirectoryIcon name="switchUsers"/><ClinicSelect aria-label={t('switchDoctor')} value="" onChange={event=>navigate('/clinic/doctors/'+event.target.value+(tab==='profile'?'':'/'+tab))} options={[{value:'',label:t('switchDoctor'),disabled:true},...directory.doctors.map(item=>({value:item.id,label:arabic?doctorUser(directory,item).nameAr:doctorUser(directory,item).name}))]} indicator={<DirectoryIcon name="switchDown"/>}/></div>
      <PermissionGuard permission={PERMISSIONS.doctorsUpdate}><ClinicButton size="medium" onClick={onEdit}><DirectoryIcon name="edit"/>{t('edit')}</ClinicButton>
      <ClinicButton size="medium" onClick={onStatus}><DirectoryIcon name="power"/>{t(doctor.isActive?'deactivate':'reactivate')}</ClinicButton></PermissionGuard></div>
  </div><nav className="doctor-tabs" aria-label={t('profile')}>{doctorTabs.map(item=><Link key={item} to={'/clinic/doctors/'+doctor.id+(item==='profile'?'':'/'+item)} aria-current={tab===item?'page':undefined}><DirectoryIcon name={item==='hours'?'hoursTab':item==='exceptions'?'exceptionsTab':item==='bookable'?'bookableTab':item==='history'?'historyTab':'profileTab'}/>{t(item)}{item==='exceptions'&&!!doctor.exceptions?.length&&<span>{doctor.exceptions.length}</span>}</Link>)}</nav></section>
}
