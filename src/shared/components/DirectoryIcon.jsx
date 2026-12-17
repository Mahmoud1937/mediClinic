import {directoryAssets} from '../constants/directoryAssets'
export default function DirectoryIcon({name}){return <span className="directory-icon" aria-hidden="true"><img src={directoryAssets[name]} alt=""/></span>}
