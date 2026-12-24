import {useEffect,useRef,useState} from 'react'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import ClinicButton from '../../../shared/components/ClinicButton'
import {dateLabel,money} from '../constants/servicesData'

export function ServiceMenu({items}){
  const [open,setOpen]=useState(false),ref=useRef(null)
  useEffect(()=>{if(!open)return;const close=event=>{if(!ref.current?.contains(event.target))setOpen(false)},escape=event=>{if(event.key==='Escape')setOpen(false)};document.addEventListener('pointerdown',close);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',escape)}},[open])
  return <div className="service-menu" ref={ref}><button className="directory-icon-button" aria-label="More actions" aria-expanded={open} onClick={()=>setOpen(current=>!current)}><DirectoryIcon name="serviceMenu"/></button>{open&&<div className="service-menu-items" role="menu">{items.map(item=><button key={item.label} role="menuitem" disabled={item.disabled} onClick={()=>{setOpen(false);item.onClick()}}>{item.label}</button>)}</div>}</div>
}
export function ServiceHistory({services}){
  const history=services.flatMap(service=>service.history.map(entry=>({...entry,serviceId:service.id}))).sort((a,b)=>b.at.localeCompare(a.at))
  return <section className="service-history"><h2>Change history</h2>{history.length?<ol>{history.map(entry=><li key={entry.id}><span className="service-history-avatar">{entry.actor.split(' ').slice(0,2).map(word=>word[0]).join('')}</span><div><strong>{entry.detail}</strong><small>{entry.actor} · {new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short'}).format(new Date(entry.at))}</small></div><DirectoryBadge active={entry.action==='Created'}>{entry.action}</DirectoryBadge></li>)}</ol>:<p className="directory-muted">No changes recorded yet.</p>}</section>
}
export function ScopeLabel({price,directory}){
  const branch=directory.branches.find(item=>item.id===price.branchId),doctor=directory.doctors.find(item=>item.id===price.doctorId),name=directory.users.find(item=>item.id===doctor?.userId)?.name
  return <span className="service-scope-label"><DirectoryIcon name={price.doctorId?'serviceDoctor':price.branchId?'servicePin':'servicePrices'}/>{[branch?.name,name].filter(Boolean).join(' · ')||'Clinic price'}</span>
}
export function Validity({price}){return <>{price.from?dateLabel(price.from):'—'}{price.to?' – '+dateLabel(price.to):' onwards'}</>}
export function Discount({price}){return price?.discountType!=='none'&&price?.discount?<><span className="service-discount">{money(price.discount)}{price.discountType==='percent'?'%':''} off</span>{price.to&&<small>Until {dateLabel(price.to)}</small>}</>:<span className="directory-muted">None</span>}
export function ServiceEmpty({title='No services yet',hint='Add a service, then set its clinic price.',onAdd}){return <div className="service-empty"><DirectoryIcon name="serviceHero"/><h2>{title}</h2><p>{hint}</p>{onAdd&&<ClinicButton variant="primary" onClick={onAdd}>Add service</ClinicButton>}</div>}
