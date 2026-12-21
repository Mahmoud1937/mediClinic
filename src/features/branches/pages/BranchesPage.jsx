import {useState} from 'react'
import {useTranslation} from 'react-i18next'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {userName} from '../../staff/constants/staffData'
import {branchText} from '../constants/branchesCopy'
import useBranchesQuery from '../hooks/useBranchesQuery'
import BranchDialog from '../components/BranchDialog'
import BranchStatusDialog from '../components/BranchStatusDialog'

export default function BranchesPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=branchText(arabic)
  const query=useBranchesQuery()
  const [search,setSearch]=useState(''),[filter,setFilter]=useState('all'),[dialog,setDialog]=useState(null),[status,setStatus]=useState(null),[notice,setNotice]=useState('')
  const [sort,setSort]=useState({key:'catalog',desc:false})
  const data=query.data
  const branches=data?.branches??[]
  const managerOf=branch=>data.users.find(user=>user.id===branch.managerId)
  const staffCount=branch=>data.users.filter(user=>user.isActive&&user.branches.includes(branch.name)).length
  const doctorCount=branch=>data.doctors.filter(doctor=>doctor.isActive&&data.users.some(user=>user.id===doctor.userId&&user.isActive&&user.branches.includes(branch.name))).length
  const active=branches.filter(item=>item.isActive)
  const rows=branches.filter(item=>`${item.name} ${item.nameAr} ${item.code}`.toLowerCase().includes(search.trim().toLowerCase())&&(filter==='all'||item.isActive===(filter==='active')))
  if(sort.key!=='catalog')rows.sort((a,b)=>{
    const value=item=>sort.key==='staff'?staffCount(item):sort.key==='doctors'?doctorCount(item):sort.key==='code'?item.code:sort.key==='status'?String(item.isActive):arabic?item.nameAr:item.name
    const x=value(a),y=value(b);return (typeof x==='number'?x-y:x.localeCompare(y))*(sort.desc?-1:1)
  })
  const done=message=>{setDialog(null);setStatus(null);setNotice(message)}
  return <DirectoryShell title={t('title')} activeItem="branches" search={search} onSearchChange={setSearch}>
    {notice&&<p className="directory-save-notice" role="status">{notice}</p>}
    <header className="directory-page-header"><div><h1>{t('title')}</h1><p>{t('subtitle')}</p></div>
      <PermissionGuard permission={PERMISSIONS.branchesCreate}><ClinicButton size="medium" variant="primary" onClick={()=>{setNotice('');setDialog({})}}><DirectoryIcon name="plusSmall"/>{t('add')}</ClinicButton></PermissionGuard></header>
    {query.isPending?<p role="status">{t('loading')}</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<>
      <div className="directory-filters branch-filters"><label className="directory-search"><DirectoryIcon name="search"/><input aria-label={t('search')} placeholder={t('search')} value={search} onChange={event=>setSearch(event.target.value)}/></label>
        <div className="directory-filter"><ClinicSelect aria-label={t('status')} value={filter} onChange={event=>setFilter(event.target.value)} options={[{value:'all',label:t('all')},{value:'active',label:t('active')},{value:'inactive',label:t('inactive')}]} indicator={<DirectoryIcon name="down"/>}/></div>
      </div>
      <div className="directory-table-panel"><div className="branch-table-heading"><div><strong>{t("title")}</strong><span>{rows.length} / {branches.length}</span></div></div><div className="directory-table-scroll"><table className="directory-table branch-table"><thead><tr>{['branch','code','manager','staff','doctors','status','actions'].map(key=><th key={key} scope="col">{['manager','actions'].includes(key)?t(key):<button type="button" onClick={()=>setSort(current=>({key,desc:current.key===key?!current.desc:false}))}>{t(key)}<DirectoryIcon name="sort"/></button>}</th>)}</tr></thead>
        <tbody>{rows.map(item=>{const manager=managerOf(item);return <tr key={item.id}>
          <td><strong>{item.name}</strong><small lang="ar" dir="rtl">{item.nameAr}</small></td>
          <td><code>{item.code}</code></td>
          <td>{manager?userName(manager,arabic):<span className="directory-muted">{t('noManager')}</span>}</td>
          <td>{staffCount(item)}</td><td>{doctorCount(item)}</td>
          <td><DirectoryBadge active={item.isActive}>{t(item.isActive?'active':'inactive')}</DirectoryBadge></td>
          <td><div className="directory-actions">
            <PermissionGuard permission={PERMISSIONS.branchesUpdate}><ClinicButton onClick={()=>{setNotice('');setDialog(item)}}>{t('edit')}</ClinicButton><ClinicButton onClick={()=>{setNotice('');setStatus(item)}}>{t(item.isActive?'deactivate':'activate')}</ClinicButton></PermissionGuard>
          </div></td>
        </tr>})}</tbody></table></div>{!rows.length&&<div className="directory-empty branch-empty"><span className="directory-empty-icon"><DirectoryIcon name="pin"/></span><h2>{t(branches.length?'noMatches':'emptyTitle')}</h2><p>{t(branches.length?'noMatchesHint':'emptyHint')}</p>{!branches.length&&<PermissionGuard permission={PERMISSIONS.branchesCreate}><ClinicButton variant="primary" onClick={()=>setDialog({})}><DirectoryIcon name="plusSmall"/>{t('add')}</ClinicButton></PermissionGuard>}</div>}</div>
      {dialog&&<BranchDialog directory={data} branch={dialog.id?dialog:undefined} arabic={arabic} t={t} onClose={()=>setDialog(null)} onSaved={()=>done(t('saved'))}/>}
      {status&&<BranchStatusDialog directory={data} branch={status} arabic={arabic} t={t} onClose={()=>setStatus(null)} onSaved={()=>done(t('statusSaved'))}/>}
    </>}
  </DirectoryShell>
}
