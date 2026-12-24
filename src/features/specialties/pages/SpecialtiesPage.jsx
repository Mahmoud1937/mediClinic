import {useState} from 'react'
import {Link,useSearchParams} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import toast from 'react-hot-toast'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import ClinicButton from '../../../shared/components/ClinicButton'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {specialtyText} from '../constants/specialtiesCopy'
import {isSpecialtyAdded} from '../constants/specialtyCatalog'
import useSpecialtiesQuery from '../hooks/useSpecialtiesQuery'
import useSpecialtyMutation from '../hooks/useSpecialtyMutation'
import SpecialtyDialog from '../components/SpecialtyDialog'
import '../styles/specialties.css'

function Loading({t}){return <section className="specialty-loading" role="status" aria-label={t('loading')}><span/><span/>{[0,1,2,3,4,5].map(row=><div key={row}>{[0,1,2,3,4].map(cell=><i key={cell}/>)}</div>)}</section>}
function EmptyState({t,empty,onAdd,onClear}){return <section className="specialty-empty"><span className="specialty-empty-icon"><DirectoryIcon name={empty?'specialtyEmpty':'specialtyNoMatches'}/></span><h2>{t(empty?'emptyTitle':'noMatches')}</h2><p>{t(empty?'emptyHint':'noMatchesHint')}</p>{empty?<PermissionGuard permission={PERMISSIONS.specialtiesUpdate}><ClinicButton variant="primary" size="medium" onClick={onAdd}><DirectoryIcon name="specialtyPlus"/>{t('enableTitle')}</ClinicButton></PermissionGuard>:<ClinicButton size="medium" onClick={onClear}>{t('clearFilters')}</ClinicButton>}</section>}
export default function SpecialtiesPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=specialtyText(arabic),[params]=useSearchParams()
  const query=useSpecialtiesQuery(),[search,setSearch]=useState(''),[status,setStatus]=useState('all'),[dialog,setDialog]=useState(null),[highlight,setHighlight]=useState([])
  const [sort,setSort]=useState({key:'catalog',desc:false})
  const data=query.data,preview=params.get('state'),loading=query.isPending||preview==='loading',locked=preview==='locked'
  const added=preview==='empty'?[]:data?.specialties.filter(isSpecialtyAdded)??[],active=added.filter(item=>item.isEnabled),inactive=added.filter(item=>!item.isEnabled)
  const count=id=>data?.doctors.filter(doctor=>doctor.specialtyId===id&&doctor.isActive).length??0
  const rows=added.filter(item=>(status==='all'||item.isEnabled===(status==='active'))&&`${item.name} ${item.nameAr} ${item.code}`.toLowerCase().includes(search.trim().toLowerCase()))
  if(sort.key!=='catalog')rows.sort((a,b)=>{const value=item=>sort.key==='doctors'?count(item.id):sort.key==='services'?item.serviceCount??0:sort.key==='code'?item.code??'':sort.key==='status'?Number(item.isEnabled):item.name;const x=value(a),y=value(b);return (typeof x==='number'?x-y:x.localeCompare(y))*(sort.desc?-1:1)})
  function clear(){setSearch('');setStatus('all')}
  function saved(result){
    const items=Array.isArray(result)?result:[result],action=dialog?.id?(dialog.isEnabled?'deactivatedToast':'activatedToast'):'addedToast'
    setDialog(null);setHighlight(items.map(item=>item.id))
    toast.success((items.length===1?items[0].name:items.length+' '+t('specialties').toLowerCase())+' '+t(action),{position:'bottom-center',style:{background:'#161b22',color:'#fff',fontSize:'13px',borderRadius:'8px'}})
  }
  const activation=useSpecialtyMutation(item=>{setHighlight([item.id]);toast.success(item.name+' '+t('activatedToast'),{position:'bottom-center',style:{background:'#161b22',color:'#fff',fontSize:'13px',borderRadius:'8px'}})})
  const allAdded=!!data&&!data.specialties.some(item=>!isSpecialtyAdded(item))
  return <DirectoryShell activeItem="specialties" title={t('title')} search={search} onSearchChange={setSearch} className="specialties-workspace">
    <header className="directory-page-header"><div><h1>{t('title')}</h1>{!loading&&!locked&&<p>{t('subtitle')}</p>}</div>{!loading&&!locked&&<PermissionGuard permission={PERMISSIONS.specialtiesUpdate}><ClinicButton size="medium" variant="primary" disabled={allAdded} onClick={()=>setDialog({})}><DirectoryIcon name="specialtyPlus"/>{t('enableTitle')}</ClinicButton></PermissionGuard>}</header>
    {locked?<section className="specialty-locked"><span className="specialty-lock-icon"><DirectoryIcon name="specialtyLock"/></span><h2>{t('lockedTitle')}</h2><p>{t('lockedHint')}</p><div><Link className="clinic-button clinic-button-primary clinic-button-medium" to="/clinic/profile">{t('goProfile')}</Link><Link className="clinic-button clinic-button-secondary clinic-button-medium" to="/clinic/overview">{t('dashboard')}</Link></div></section>:loading?<Loading t={t}/>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:!added.length?<EmptyState t={t} empty onAdd={()=>setDialog({})}/>:<>
      {!active.length&&<div className="directory-alert specialty-none-active"><DirectoryIcon name="warning"/><div><strong>{t('noneActive')}</strong><p>{t('noneActiveHint')}</p></div></div>}
      <div className="specialty-stats">{[
        ['enabled',active.length,inactive.length+' '+t('activeHint'),'specialtyAward'],
        ['services',data.services?.length??added.reduce((sum,item)=>sum+(item.serviceCount??0),0),t('servicesHint'),'statTag'],
        ['withoutDoctor',active.filter(item=>!count(item.id)).length,t('withoutHint'),'statDoctor'],
      ].map(([label,value,hint,icon])=><section key={label} className="directory-card"><div><span className="specialty-stat-icon"><DirectoryIcon name={icon}/></span>{t(label)}</div><strong>{value}</strong><small>{hint}</small></section>)}</div>
      <section className="specialty-filters"><nav className="specialty-status-tabs" aria-label={t('status')}>{[['all',added.length],['active',active.length],['inactive',inactive.length]].map(([key,total])=><button key={key} type="button" aria-current={status===key?'page':undefined} onClick={()=>setStatus(key)}>{t(key)}<span>{total}</span></button>)}</nav>
        <div className="specialty-filter-search"><label className="directory-search"><DirectoryIcon name="search"/><input aria-label={t('search')} placeholder={t('search')} value={search} onChange={event=>setSearch(event.target.value)}/></label></div>
        {!!search.trim()&&<div className="specialty-search-chips"><span>{t('searchLabel')}: {search}<button type="button" aria-label={t('clearSearch')} onClick={()=>setSearch('')}><DirectoryIcon name="specialtyRemove"/></button></span><button type="button" className="directory-text-link" onClick={clear}>{t('clearFilters')}</button></div>}
      </section>
      {activation.isError&&<QueryErrorState error={activation.error} onRetry={()=>activation.reset()}/>}
      {rows.length?<div className="directory-table-panel"><div className="directory-table-scroll"><table className="directory-table specialty-table"><colgroup>{[340,150,130,130,170,206].map((width,index)=><col key={index} style={{width:width/1126*100+'%'}}/>)}</colgroup><thead><tr>{['specialty','code','doctors','services','status','actions'].map(key=><th key={key} scope="col" aria-sort={sort.key===key?(sort.desc?'descending':'ascending'):undefined}>{key==='actions'?t(key):<button onClick={()=>setSort(current=>({key,desc:current.key===key?!current.desc:false}))}>{t(key)}</button>}</th>)}</tr></thead>
        <tbody>{rows.map(item=><tr key={item.id} data-specialty-id={item.id} className={highlight.includes(item.id)?'specialty-row-added':''}><td><strong>{item.name}</strong>{item.nameAr&&<small lang="ar" dir="auto">{item.nameAr}</small>}</td><td>{item.code?<code>{item.code}</code>:'—'}</td>
          <td>{count(item.id)?<Link className="directory-text-link" to={'/clinic/doctors?specialty='+item.id}>{count(item.id)}</Link>:<span className="directory-muted">0</span>}</td><td>{item.serviceCount??0}</td>
          <td><span className={`directory-badge ${item.isEnabled?'directory-badge-good':'directory-badge-neutral'}`}><DirectoryIcon name={item.isEnabled?'goodDot':'neutralDot'}/>{t(item.isEnabled?'active':'inactive')}</span></td>
          <td><PermissionGuard permission={PERMISSIONS.specialtiesUpdate}><ClinicButton disabled={activation.isPending} onClick={()=>item.isEnabled?setDialog(item):activation.mutate({specialtyId:item.id,isEnabled:true})}>{t(item.isEnabled?'disable':'enable')}</ClinicButton></PermissionGuard></td>
        </tr>)}</tbody></table></div></div>:<EmptyState t={t} onClear={clear}/>}
    </>}
    {dialog&&data&&<PermissionGuard permission={PERMISSIONS.specialtiesUpdate}><SpecialtyDialog directory={data} specialty={dialog.id?dialog:undefined} arabic={arabic} t={t} onClose={()=>setDialog(null)} onSaved={saved}/></PermissionGuard>}
  </DirectoryShell>
}
