import { statusDetails } from '../constants/clinicProfile'
import ClinicProfileIcon from './ClinicProfileIcon'

export default function ClinicStatusBadge({ status, arabic }) {
  const detail = statusDetails[status]
  return <span className={`cp-badge cp-tone-${detail.tone}`}><ClinicProfileIcon name={detail.dot} />{arabic ? detail.labelAr : detail.label}</span>
}
