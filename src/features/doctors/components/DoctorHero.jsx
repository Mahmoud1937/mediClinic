import {Link} from 'react-router-dom'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import ClinicButton from '../../../shared/components/ClinicButton'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {doctorUser,doctorSpecialty} from '../../../shared/constants/clinicDirectoryData'

export default function DoctorHero({directory,doctor,tab,arabic,t,onEdit,onStatus}){
  const user=doctorUser(directory,doctor),specialty=doctorSpecialty(directory,doctor)
  const name=arabic?user.nameAr:user.name
  const initials=name.replace(/^(Dr\.\s*|د\.\s*)/,'').split(' ').slice(0,2).map(word=>word[0]).join('')
  return <section className="doctor-hero"><div className="doctor-banner"/><div className="doctor-hero-body">
    <span className="doctor-avatar">{initials}</span>
    <div className="doctor-hero-copy"><div className="doctor-name"><h1>{name}</h1><DirectoryBadge active={doctor.isActive}>{t(doctor.isActive?'active':'inactive')}</DirectoryBadge></div>
      <p>{arabic?specialty.nameAr:specialty.name} · {t(doctor.clinicalRank)}{doctor.academicTitle?' · '+t(doctor.academicTitle):''}</p>
      <div className="doctor-meta">{doctor.licenseNumber&&<span><DirectoryIcon name="award"/>{t('licenseLabel')} {doctor.licenseNumber}</span>}<span><DirectoryIcon name="pin"/>{user.branches.join(', ')||'—'}</span><span><DirectoryIcon name="mail"/><bdi>{user.email}</bdi></span></div>
    </div>
    <PermissionGuard permission={PERMISSIONS.doctorsUpdate}><div className="doctor-hero-actions"><ClinicButton size="medium" onClick={onEdit}><DirectoryIcon name="edit"/>{t('edit')}</ClinicButton>
      <ClinicButton size="medium" onClick={onStatus}><DirectoryIcon name="power"/>{t(doctor.isActive?'deactivate':'reactivate')}</ClinicButton></div></PermissionGuard>
  </div><nav className="doctor-tabs" aria-label={t('profile')}>{['profile','education','experience'].map(item=><Link key={item} to={'/clinic/doctors/'+doctor.id+(item==='profile'?'':'/'+item)} aria-current={tab===item?'page':undefined}>{t(item)}{item!=='profile'&&<span>{doctor[item].length}</span>}</Link>)}</nav></section>
}
