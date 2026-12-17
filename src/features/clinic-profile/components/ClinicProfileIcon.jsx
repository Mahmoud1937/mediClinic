import { profileAssets } from '../constants/clinicProfileAssets'

export default function ClinicProfileIcon({ name }) {
  return <span className="cp-icon" aria-hidden="true"><img src={profileAssets[name]} alt="" /></span>
}
