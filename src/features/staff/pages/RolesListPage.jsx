import {useState} from 'react'
import {Link,useNavigate,useLocation} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import useClinicDirectoryQuery from '../../../shared/hooks/useClinicDirectoryQuery'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import ClinicButton from '../../../shared/components/ClinicButton'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import StaffShell from '../components/StaffShell'
import StaffKpis from '../components/StaffKpis'
import StaffStatus from '../components/StaffStatus'
import RoleForm from '../components/RoleForm'
import {staffText} from '../constants/staffCopy'
import {permissionCatalog} from '../constants/permissionCatalog'

export default function RolesListPage(){
  const {i18n}=useTranslation(),t=staffText(i18n.language.startsWith('ar')),query=useClinicDirectoryQuery(),navigate=useNavigate(),location=useLocation()
  const [search,setSearch]=useState(''),[filter,setFilter]=useState('all'),[sort,setSort]=useState({key:'name',descending:false})
  const data=query.data,roles=data?.roles??[],users=data?.users??[],activeRoles=roles.filter(role=>role.isActive).length
  const activeAccounts=users.filter(user=>user.isActive),offRole=activeAccounts.filter(user=>!roles.find(role=>role.id===user.roleId)?.isActive).length
  const people=role=>users.filter(user=>user.roleId===role.id&&user.isActive)
  const rows=roles.filter(role=>`${role.name} ${role.code}`.toLowerCase().includes(search.toLowerCase())&&(filter==='all'||role.isActive===(filter==='active')))
  const sortValue=role=>sort.key==='name'?role.name:sort.key==='people'?people(role).length:sort.key==='permissions'?role.permissions.length:Number(role.isActive)
  rows.sort((a,b)=>{const x=sortValue(a),y=sortValue(b);return (typeof x==='number'?x-y:x.localeCompare(y))*(sort.descending?-1:1)})
  return <StaffShell roles title={t('roles')} search={search} onSearchChange={setSearch}>
    <header className="directory-page-header"><div><h1>{t('roles')}</h1><p>{t('rolesSubtitle')}</p></div><PermissionGuard permission={PERMISSIONS.rolesManage}><ClinicButton variant="primary" size="medium" onClick={()=>navigate('/clinic/roles/new')}><DirectoryIcon name="plus"/>{t('createRole')}</ClinicButton></PermissionGuard></header>
    {query.isPending?<p role="status">{t('loading')}</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<>
      <StaffKpis items={[{label:t('roles'),value:roles.length,hint:`${activeRoles} ${t('active')} · ${roles.length-activeRoles} ${t('inactive')}`,icon:'shieldLarge',onClick:()=>setFilter('all')},{label:t('peopleActiveRole'),value:activeAccounts.length-offRole,hint:`${activeAccounts.length} ${t('activeAccounts')}`,icon:'users',onClick:()=>setFilter('active')},{label:t('peopleInactiveRole'),value:offRole,hint:t('inactiveRoleHint'),icon:'alert',onClick:()=>setFilter('inactive')}]}/>
      <div className="staff-role-filter"><h2>{t(filter==='all'?'allRoles':filter)} <span className="staff-count">{rows.length}</span></h2>{filter!=='all'&&<ClinicButton onClick={()=>setFilter('all')}>{t('clear')}</ClinicButton>}</div>
      <section className="directory-table-panel"><div className="directory-table-scroll"><table className="directory-table staff-roles-table"><thead><tr>{[['name','role'],['people','activeUsers'],['permissions','effectivePermissions'],['status','status'],['actions','actions']].map(([key,label])=><th key={key} aria-sort={sort.key===key?(sort.descending?'descending':'ascending'):undefined}>{key==='actions'?t(label):<button onClick={()=>setSort({key,descending:sort.key===key?!sort.descending:false})}>{t(label)}<DirectoryIcon name="sort"/></button>}</th>)}</tr></thead><tbody>{rows.map(role=><tr key={role.id}><td><Link className="directory-name" to={'/clinic/roles/'+role.id}>{role.name}</Link><small><code className="staff-code">{role.code}</code></small></td><td><div className="staff-people"><span className="staff-avatar-stack">{people(role).slice(0,3).map(user=><span key={user.id} title={user.name}>{user.name.replace('Dr. ','').split(' ').slice(0,2).map(word=>word[0]).join('')}</span>)}{people(role).length>3&&<span>+{people(role).length-3}</span>}</span><span>{people(role).length}</span></div></td><td><div className="staff-permission-count"><meter min="0" max={permissionCatalog.length} value={role.permissions.length}/><span>{role.permissions.length} {t('of')} {permissionCatalog.length}</span></div></td><td><StaffStatus active={role.isActive}>{t(role.isActive?'active':'inactive')}</StaffStatus></td><td><Link className="clinic-button" to={'/clinic/roles/'+role.id}>{t('open')}</Link></td></tr>)}</tbody></table></div>{!rows.length&&<p className="staff-no-rows">{t('noMatches')}</p>}</section>
      {location.pathname.endsWith('/new')&&<RoleForm t={t} onClose={()=>navigate('/clinic/roles')} onSaved={role=>navigate('/clinic/roles/'+role.id,{state:{saved:true}})}/>}
    </>}
  </StaffShell>
}
