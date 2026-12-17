import { clinicAssets } from '../constants/clinicAssets'

export default function ClinicIcon({ name, className = '' }) {
  return <span className={`clinic-icon ${className}`} aria-hidden="true"><img src={clinicAssets[name]} alt="" /></span>
}
