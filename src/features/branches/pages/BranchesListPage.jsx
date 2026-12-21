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
import {branchText} from '../constants/branchesCopy'
import {branchStaff,hoursSummary,managerOf,openDays,userDisplay} from '../constants/branchesData'
import useBranchesQuery from '../hooks/useBranchesQuery'
import BranchFormDialog from '../components/BranchFormDialog'
import '../styles/branches.css'

export default function BranchesListPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=branchText(arabic)
  const query=useBranchesQuery(),data=query.data
  const [search,setSearch]=useState(''),[filter,setFilter]=useState('all'),[desc,setDesc]=useState(false),[dialog,setDialog]=useState(false),[saved,setSaved]=useState(false)
  const needle=search.trim().toLowerCase()
  const rows=(data?.branches??[]).filter(item=>`${item.name} ${item.address} ${item.phone}`.toLowerCase().includes(needle)&&(filter==='all'||item.isActive===(filter==='active')))
    .sort((a,b)=>a.name.localeCompare(b.name)*(desc?-1:1))
  const empty=data&&!data.branches.length
  const clear=()=>{setSearch('');setFilter('all')}
  return <DirectoryShell title={t('title')} activeItem="branches" search={search} onSearchChange={setSearch}>
    {saved&&<p className="directory-save-notice" role="status">{t('savedCreated')}</p>}
    <header className="directory-page-header"><div><h1>{t('title')}</h1><p>{t('subtitle')}</p></div>
      <PermissionGuard permission={PERMISSIONS.branchesCreate}><ClinicButton size="medium" variant="primary" onClick={()=>{setSaved(false);setDialog(true)}}><DirectoryIcon name="plusSmall"/>{t('create')}</ClinicButton></PermissionGuard></header>
    {query.isPending?<div className="branch-skeleton" role="status" aria-label={t('loading')}>{[0,1,2,3].map(key=><span key={key}/>)}</div>
      :query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<>
      {!empty&&<div className="directory-filters branch-filters"><label className="directory-search"><DirectoryIcon name="search"/><input aria-label={t('search')} placeholder={t('search')} value={search} onChange={event=>setSearch(event.target.value)}/></label>
        <div className="directory-filter"><ClinicSelect aria-label={t('status')} value={filter} onChange={event=>setFilter(event.target.value)} options={[{value:'all',label:t('allStatuses')},{value:'active',label:t('active')},{value:'inactive',label:t('inactive')}]} indicator={<DirectoryIcon name="down"/>}/></div></div>}
      {empty?<section className="directory-empty branch-empty"><DirectoryIcon name="empty"/><h2>{t('emptyTitle')}</h2><p>{t('emptyBody')}</p>
        <PermissionGuard permission={PERMISSIONS.branchesCreate}><ClinicButton variant="primary" onClick={()=>setDialog(true)}><DirectoryIcon name="plusSmall"/>{t('create')}</ClinicButton></PermissionGuard></section>
      :<div className="directory-table-panel"><div className="directory-table-scroll"><table className="directory-table branch-table"><thead><tr>
        <th scope="col" aria-sort={desc?'descending':'ascending'}><button onClick={()=>setDesc(value=>!value)}>{t('branch')}<DirectoryIcon name="sort"/></button></th>
        {['manager','phone'].map(key=><th key={key} scope="col">{t(key)}</th>)}<th scope="col" className="branch-num">{t('staff')}</th>
        {['openingHours','status','actions'].map(key=><th key={key} scope="col">{t(key)}</th>)}</tr></thead>
        <tbody>{rows.map(item=>{const manager=managerOf(data,item)
          return <tr key={item.id}><td><Link className="directory-text-link" to={'/clinic/branches/'+item.id}><strong>{item.name}</strong></Link><small><bdi>{item.address||'—'}</bdi></small></td>
            <td>{manager?userDisplay(manager,arabic):<span className="branch-warn-badge">{t('noManager')}</span>}</td>
            <td dir="ltr" className="branch-phone">{item.phone||'—'}</td><td className="branch-num">{branchStaff(data,item).length}</td>
            <td>{openDays(item)?hoursSummary(item,t):<span className="branch-warn-badge">{t('noHours')}</span>}</td>
            <td><DirectoryBadge active={item.isActive}>{t(item.isActive?'active':'inactive')}</DirectoryBadge></td>
            <td><Link className="clinic-button clinic-button-secondary clinic-button-small" to={'/clinic/branches/'+item.id}>{t('open')}</Link></td></tr>})}</tbody></table></div>
        {!rows.length&&<div className="directory-empty"><p><strong>{t('noMatches')}</strong></p><p>{t('noMatchesHint')}</p><ClinicButton onClick={clear}>{t('clearFilters')}</ClinicButton></div>}</div>}
      {dialog&&<BranchFormDialog t={t} onClose={()=>setDialog(false)} onSaved={()=>{setDialog(false);setSaved(true)}}/>}
    </>}
  </DirectoryShell>
}
