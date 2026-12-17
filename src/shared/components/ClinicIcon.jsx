import { clinicAssets } from '../constants/clinicAssets'

export default function ClinicIcon({ name, src, className = '' }) {
  return <span className={`clinic-icon ${className}`} aria-hidden="true"><img src={src ?? clinicAssets[name]} alt="" /></span>
}
