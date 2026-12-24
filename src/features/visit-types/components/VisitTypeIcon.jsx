import MaskIcon from '../../../shared/components/MaskIcon'
import { directoryAssets, directoryNavigationAssets } from '../../../shared/constants/directoryAssets'
import { clinicAssets } from '../../../shared/constants/clinicAssets'
import { profileAssets } from '../../clinic-profile/constants/clinicProfileAssets'

const icons = {
  examination: directoryNavigationAssets.doctors,
  consultation: clinicAssets.activity,
  followUp: clinicAssets.undo,
  layers: clinicAssets.layers,
  user: clinicAssets.user,
  list: profileAssets.list,
  edit: directoryAssets.edit,
  plus: directoryAssets.plusSmall,
  lock: clinicAssets.lock,
  critical: profileAssets.critical,
}

export default function VisitTypeIcon({ name, size = 16 }) {
  return <MaskIcon src={icons[name]} size={size} />
}
