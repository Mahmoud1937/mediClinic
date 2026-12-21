import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import BranchIcon from './BranchIcon'
export default function BranchCard({title,subtitle,icon,action,children,className=''}){
  return <section className={'directory-card branch-card '+className}><header className="doctor-card-header">{icon&&<span className="doctor-icon-tile">{['phone','user','users','cal','list','building'].includes(icon)?<BranchIcon name={icon} size={18}/>:<DirectoryIcon name={icon}/>}</span>}
    <div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div>{action&&<div className="branch-card-action">{action}</div>}</header>{children}</section>
}
