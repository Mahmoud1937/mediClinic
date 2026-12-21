import {staffAssets} from '../constants/staffAssets'
export default function StaffIcon({name}){return <span className="directory-icon" aria-hidden="true"><img src={staffAssets[name]} alt=""/></span>}
