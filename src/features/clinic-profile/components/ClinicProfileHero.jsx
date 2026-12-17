import PermissionGuard from '../../auth/components/PermissionGuard'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import ClinicButton from '../../../shared/components/ClinicButton'
import { profileName } from '../constants/clinicProfile'
import ClinicStatusBadge from './ClinicStatusBadge'
import ClinicProfileIcon from './ClinicProfileIcon'

export default function ClinicProfileHero({ profile, arabic, copy, onEdit }) {
  const initials = profileName(profile, arabic).split(' ').slice(0, 2).map(word => word[0]).join('')
  return <section className="cp-hero" aria-label={copy.title}>
    <div className="cp-banner" />
    <div className="cp-hero-body">
      <span className="cp-logo">{profile.logo ? <img src={profile.logo.dataUrl} alt="" /> : initials}</span>
      <div className="cp-hero-copy">
        <div className="cp-heading"><h1>{profileName(profile, arabic)}</h1><ClinicStatusBadge status={profile.status} arabic={arabic} /></div>
        <p>{copy.subtitle}</p>
        <div className="cp-meta">
          {profile.phone && <span><ClinicProfileIcon name="phone" /><bdi>{profile.phone}</bdi></span>}
          <span><ClinicProfileIcon name="building" />{profile.activeBranches} {copy.branches}</span>
        </div>
      </div>
      <PermissionGuard permission={PERMISSIONS.profileUpdate}><ClinicButton className="cp-edit" variant="primary" size="medium" onClick={onEdit}><ClinicProfileIcon name="edit" />{copy.edit}</ClinicButton></PermissionGuard>
    </div>
  </section>
}
