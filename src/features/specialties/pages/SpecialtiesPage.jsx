import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import toast from 'react-hot-toast'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import ClinicButton from '../../../shared/components/ClinicButton'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {specialtyText} from '../constants/specialtiesCopy'
import useSpecialtiesQuery from '../hooks/useSpecialtiesQuery'
import SpecialtyDialog from '../components/SpecialtyDialog'
import '../styles/specialties.css'

export default function SpecialtiesPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=specialtyText(arabic)
  const query=useSpecialtiesQuery()
  const [search,setSearch]=useState(''),[dialog,setDialog]=useState(null),[highlight,setHighlight]=useState(null)
  const [sort,setSort]=useState({key:'catalog',desc:false})
  const data=query.data
  const count=id=>data.doctors.filter(doctor=>doctor.specialtyId===id&&doctor.isActive).length
  const enabled=data?.specialties.filter(item=>item.isEnabled)??[]
  const rows=enabled.filter(item=>`${item.name} ${item.nameAr} ${item.code}`.toLowerCase().includes(search.trim().toLowerCase()))
  if(sort.key!=='catalog')rows.sort((a,b)=>{const value=item=>sort.key==='doctors'?count(item.id):sort.key==='services'?item.serviceCount??0:sort.key==='code'?item.code??'':arabic?item.nameAr||item.name:item.name;const x=value(a),y=value(b);return (typeof x==='number'?x-y:x.localeCompare(y))*(sort.desc?-1:1)})
  function saved(item){const removed=!!dialog?.id;setDialog(null);setHighlight(removed?null:item.id);toast.success((arabic?item.nameAr||item.name:item.name)+' '+t(removed?'removedToast':'addedToast'),{position:'bottom-center',style:{background:'#161b22',color:'#fff',fontSize:'13px',borderRadius:'8px'}})}
  return <DirectoryShell activeItem="specialties" title={<><span className="specialty-breadcrumb-parent">{t('configuration')}</span><span className="specialty-breadcrumb-separator">›</span>{t('title')}</>} search={search} onSearchChange={setSearch} className="specialties-workspace">
    <header className="directory-page-header"><div><h1>{t('title')}</h1><p>{t('subtitle')}</p></div><PermissionGuard permission={PERMISSIONS.specialtiesUpdate}><ClinicButton size="medium" variant="primary" onClick={()=>setDialog({})}><DirectoryIcon name="plusSmall"/>{t('enableTitle')}</ClinicButton></PermissionGuard></header>
    {query.isPending?<p role="status">{arabic?'جارٍ التحميل…':'Loading…'}</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<>
      <div className="specialty-stats">{[
        ['enabled',enabled.length,t('offered'),'award'],
        ['services',enabled.reduce((sum,item)=>sum+(item.serviceCount??0),0),t('servicesHint'),'statTag'],
        ['withoutDoctor',enabled.filter(item=>!count(item.id)).length,t('withoutHint'),'statDoctor'],
      ].map(([label,value,hint,icon])=><section key={label} className={`directory-card${label==='withoutDoctor'&&value?' specialty-stat-warning':''}`}><div><span className="specialty-stat-icon"><DirectoryIcon name={icon}/></span>{t(label)}</div><strong>{value}</strong><small>{hint}</small></section>)}</div>
      <div className="directory-filters specialty-filters"><label className="directory-search"><DirectoryIcon name="search"/><input aria-label={t('search')} placeholder={t('search')} value={search} onChange={event=>setSearch(event.target.value)}/></label></div>
      <div className="directory-table-panel"><div className="directory-table-scroll"><table className="directory-table specialty-table"><colgroup><col style={{width:'34%'}}/><col style={{width:'15%'}}/><col style={{width:'15%'}}/><col style={{width:'15%'}}/><col style={{width:'21%'}}/></colgroup><thead><tr>{['specialty','code','doctors','services','actions'].map(key=><th key={key} scope="col" aria-sort={sort.key===key?(sort.desc?'descending':'ascending'):undefined}>{key==='actions'?t(key):<button onClick={()=>setSort(current=>({key,desc:current.key===key?!current.desc:false}))}>{t(key)}<DirectoryIcon name="sort"/></button>}</th>)}</tr></thead>
        <tbody>{rows.map(item=><tr key={item.id} className={highlight===item.id?'specialty-row-added':''}><td><strong>{item.name}</strong>{item.nameAr&&<small lang="ar">{item.nameAr}</small>}</td><td>{item.code?<code>{item.code}</code>:'—'}</td>
          <td>{count(item.id)?<Link className="directory-text-link" to={'/clinic/doctors?specialty='+item.id}>{count(item.id)}</Link>:<span className="directory-muted">0</span>}</td>
          <td>{item.serviceCount??0}</td><td><PermissionGuard permission={PERMISSIONS.specialtiesUpdate}><ClinicButton onClick={()=>setDialog(item)}>{t('disable')}</ClinicButton></PermissionGuard></td>
        </tr>)}</tbody></table></div>{!rows.length&&<p className="specialty-no-matches">{t('noMatches')}</p>}</div>
      {dialog&&<SpecialtyDialog directory={data} specialty={dialog.id?dialog:undefined} arabic={arabic} t={t} onClose={()=>setDialog(null)} onSaved={saved}/>}
    </>}
  </DirectoryShell>
}
