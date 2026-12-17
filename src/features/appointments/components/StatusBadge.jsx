import { statusLabels } from '../constants/appointments'
import AppointmentIcon from './AppointmentIcon'
export default function StatusBadge({ status, arabic = false }) {
  return <span className={`appointment-badge appointment-badge-${status}`}><AppointmentIcon name={`dot-${status}`} />{statusLabels[status]?.[arabic ? 1 : 0] ?? status}</span>
}
