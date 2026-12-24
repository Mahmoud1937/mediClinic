import MaskIcon from '../../../shared/components/MaskIcon'
import { directoryAssets, directoryNavigationAssets } from '../../../shared/constants/directoryAssets'
import { clinicAssets } from '../../../shared/constants/clinicAssets'
import { profileAssets } from '../../clinic-profile/constants/clinicProfileAssets'

const icons = {
  timer: directoryAssets.timer,
  list: profileAssets.list,
  sliders: directoryNavigationAssets.hours,
  edit: directoryAssets.edit,
  plus: directoryAssets.plusSmall,
  check: clinicAssets.checkSmall,
  lock: clinicAssets.lock,
  critical: profileAssets.critical,
}

export default function SchedulingIcon({ name, size = 16 }) {
  return <MaskIcon src={icons[name]} size={size} />
}
