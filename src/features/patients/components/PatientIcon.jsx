import {patientAssets} from '../constants/patientAssets'
export default function PatientIcon({name}){return <span className="directory-icon" aria-hidden="true"><img src={patientAssets[name]} alt=""/></span>}
