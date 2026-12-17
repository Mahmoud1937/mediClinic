import {visitAssets} from '../constants/visitAssets'
export default function VisitIcon({name}){return <span className="visit-icon" aria-hidden="true"><img src={visitAssets[name]} alt=""/></span>}
