import { profileName } from '../constants/clinicProfile'
import ClinicProfileCard from './ClinicProfileCard'
import ClinicStatusBadge from './ClinicStatusBadge'

export default function ClinicProfileDetails({ profile, copy, arabic, search }) {
  const fields = [
    { id: 'name', value: <strong>{profileName(profile, arabic)}</strong>, search: profile.name },
    { id: 'phone', value: <bdi>{profile.phone || copy.notSet}</bdi>, search: profile.phone },
    { id: 'logo', value: profile.logo ? <img className="cp-detail-logo" src={profile.logo.dataUrl} alt={copy.logo} /> : <span className="cp-muted">{copy.notSet}</span>, search: copy.logo },
    { id: 'status', value: <ClinicStatusBadge status={profile.status} arabic={arabic} />, search: profile.status },
  ].filter(field => `${copy[field.id]} ${field.search}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()))
  return <ClinicProfileCard title={copy.details} description={copy.detailsDescription} icon="buildingTile">
    <dl className="cp-details">{fields.map(field => <div className="cp-detail" key={field.id}>
      <dt><strong>{copy[field.id]}</strong><span>{copy[`${field.id}Hint`]}</span></dt><dd>{field.value}</dd>
    </div>)}</dl>
    {!fields.length && <p className="cp-muted" role="status">{copy.noMatches}</p>}
  </ClinicProfileCard>
}
