import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {specialtyText} from '../constants/specialtiesCopy'
import useSpecialtiesQuery from '../hooks/useSpecialtiesQuery'
import SpecialtyDialog from '../components/SpecialtyDialog'

export default function SpecialtiesPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=specialtyText(arabic)
  const query=useSpecialtiesQuery()
  const [search,setSearch]=useState(''),[filter,setFilter]=useState('all'),[dialog,setDialog]=useState(null),[saved,setSaved]=useState(false)
  const [sort,setSort]=useState({key:'catalog',desc:false})
  const data=query.data
  const count=id=>data.doctors.filter(doctor=>doctor.specialtyId===id&&doctor.isActive).length
  const enabled=data?.specialties.filter(item=>item.isEnabled)??[]
  const rows=data?.specialties.filter(item=>`${item.name} ${item.nameAr} ${item.code}`.toLowerCase().includes(search.toLowerCase())&&(filter==='all'||item.isEnabled===(filter==='enabled')))??[]
  if(sort.key!=='catalog')rows.sort((a,b)=>{const value=item=>sort.key==='doctors'?count(item.id):sort.key==='services'?item.serviceCount:sort.key==='code'?item.code:arabic?item.nameAr:item.name;const x=value(a),y=value(b);return (typeof x==='number'?x-y:x.localeCompare(y))*(sort.desc?-1:1)})
  return <DirectoryShell title={t('title')} search={search} onSearchChange={setSearch}>
    {saved&&<p className="directory-save-notice" role="status">{t('saved')}</p>}
    <header className="directory-page-header"><div><h1>{t('title')}</h1><p>{t('subtitle')}</p></div><PermissionGuard permission={PERMISSIONS.specialtiesUpdate}><ClinicButton size="medium" variant="primary" onClick={()=>{setSaved(false);setDialog({})}}><DirectoryIcon name="plusSmall"/>{t('enableTitle')}</ClinicButton></PermissionGuard></header>
    {query.isPending?<p role="status">{arabic?'جارٍ التحميل…':'Loading…'}</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<>
      <div className="specialty-stats">{[
        ['enabled',enabled.length,t('inCatalog')+' · '+data.specialties.length,'statLayers'],
        ['services',enabled.reduce((sum,item)=>sum+item.serviceCount,0),t('acrossEnabled'),'statTag'],
        ['withoutDoctor',enabled.filter(item=>!count(item.id)).length,t('everyHasDoctor'),'statDoctor'],
      ].map(([label,value,hint,icon])=><section key={label} className="directory-card"><div><DirectoryIcon name={icon}/>{t(label)}</div><strong>{value}</strong><small>{hint}</small></section>)}</div>
      <div className="directory-filters specialty-filters"><label className="directory-search"><DirectoryIcon name="search"/><input aria-label={t('search')} placeholder={t('search')} value={search} onChange={event=>setSearch(event.target.value)}/></label>
        <div className="directory-filter"><ClinicSelect aria-label={t('status')} value={filter} onChange={event=>setFilter(event.target.value)} options={[{value:'all',label:t('all')},{value:'enabled',label:t('enabled')},{value:'disabled',label:t('notEnabled')}]} indicator={<DirectoryIcon name="down"/>}/></div>
      </div>
      <div className="directory-table-panel"><div className="directory-table-scroll"><table className="directory-table specialty-table"><thead><tr>{['specialty','code','doctors','services','status','actions'].map(key=><th key={key} scope="col">{['status','actions'].includes(key)?t(key):<button onClick={()=>setSort(current=>({key,desc:current.key===key?!current.desc:false}))}>{t(key)}<DirectoryIcon name="sort"/></button>}</th>)}</tr></thead>
        <tbody>{rows.map(item=><tr key={item.id}><td><strong>{item.name}</strong><small lang="ar" dir="rtl">{item.nameAr}</small></td><td><code>{item.code}</code></td>
          <td>{count(item.id)?<Link className="directory-text-link" to={'/clinic/doctors?specialty='+item.id}>{count(item.id)}</Link>:<span className="directory-muted">0</span>}</td>
          <td>{item.serviceCount}</td><td><DirectoryBadge active={item.isEnabled}>{t(item.isEnabled?'enabled':'notEnabled')}</DirectoryBadge></td>
          <td><PermissionGuard permission={PERMISSIONS.specialtiesUpdate}><ClinicButton onClick={()=>{setSaved(false);setDialog(item)}}>{t(item.isEnabled?'disable':'enable')}</ClinicButton></PermissionGuard></td>
        </tr>)}</tbody></table></div>{!rows.length&&<p className="directory-empty">{t('noMatches')}</p>}</div>
      <p className="specialty-footnote"><DirectoryIcon name="info"/>{t('hint')}</p>
      {dialog&&<SpecialtyDialog directory={data} specialty={dialog.id?dialog:undefined} arabic={arabic} t={t} onClose={()=>setDialog(null)} onSaved={()=>{setDialog(null);setSaved(true)}}/>}
    </>}
  </DirectoryShell>
}
