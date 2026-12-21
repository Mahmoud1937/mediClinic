import {useState} from 'react'
import {Link,useNavigate,useLocation,useSearchParams} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import useClinicDirectoryQuery from '../../../shared/hooks/useClinicDirectoryQuery'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import StaffShell from '../components/StaffShell'
import StaffKpis from '../components/StaffKpis'
import StaffIcon from '../components/StaffIcon'
import StaffStatus from '../components/StaffStatus'
import UserForm from '../components/UserForm'
import {staffText} from '../constants/staffCopy'
import {roleFor,userName} from '../constants/staffData'

export default function UsersListPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=staffText(arabic)
  const query=useClinicDirectoryQuery(),navigate=useNavigate(),location=useLocation(),[params,setParams]=useSearchParams()
  const [search,setSearch]=useState(''),[status,setStatus]=useState('all'),[roleId,setRoleId]=useState('all'),[branch,setBranch]=useState('all'),[page,setPage]=useState(0),[sort,setSort]=useState({key:'name',descending:false})
  const directory=query.data,users=directory?.users??[],filter=params.get('filter'),creating=location.pathname.endsWith('/new')
  const active=users.filter(user=>user.isActive).length
  const noBranch=users.filter(user=>user.isActive&&!user.branches.length).length
  const noProfile=users.filter(user=>user.isActive&&user.roleId==='doctor'&&!directory.doctors.some(doctor=>doctor.userId===user.id)).length
  function update(fn,value){fn(value);setPage(0)}
  function clear(){setSearch('');setStatus('all');setRoleId('all');setBranch('all');setPage(0);setParams({})}
  function kpi(value){clear();if(value)setParams({filter:value})}
  const rows=users.filter(user=>`${user.name} ${user.nameAr??''} ${user.email}`.toLowerCase().includes(search.trim().toLowerCase())&&(status==='all'||user.isActive===(status==='active'))&&(roleId==='all'||user.roleId===roleId)&&(branch==='all'||user.branches.includes(branch))&&(!filter||filter==='active'&&user.isActive||filter==='without-branch'&&user.isActive&&!user.branches.length||filter==='without-profile'&&user.isActive&&user.roleId==='doctor'&&!directory.doctors.some(doctor=>doctor.userId===user.id)))
  const sortValue=user=>sort.key==='name'?userName(user,arabic):sort.key==='role'?roleFor(directory,user)?.name??'':sort.key==='branches'?user.branches.join(','):sort.key==='doctor'?String(directory.doctors.some(doctor=>doctor.userId===user.id)):String(user.isActive)
  rows.sort((a,b)=>sortValue(a).localeCompare(sortValue(b))*(sort.descending?-1:1))
  const currentPage=Math.min(page,Math.max(0,Math.ceil(rows.length/11)-1)),shown=rows.slice(currentPage*11,currentPage*11+11)
  return <StaffShell title={t('users')} search={search} onSearchChange={value=>update(setSearch,value)}>
    <header className="directory-page-header"><div><h1>{t('users')}</h1><p>{t('subtitle')}</p></div><div className="directory-actions">
      <PermissionGuard permission={PERMISSIONS.rolesRead}><Link className="clinic-button clinic-button-medium" to="/clinic/roles"><StaffIcon name="shield"/>{t('roles')}</Link></PermissionGuard>
      <PermissionGuard permission={PERMISSIONS.usersCreate}><ClinicButton variant="primary" size="medium" onClick={()=>navigate('/clinic/users/new')}><DirectoryIcon name="plus"/>{t('createUser')}</ClinicButton></PermissionGuard>
    </div></header>
    {query.isPending?<p role="status">{t('loading')}</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<>
      <StaffKpis items={[{label:t('activeStaff'),value:active,hint:`${users.length-active} ${t('deactivated').toLowerCase()}`,icon:'users',onClick:()=>kpi('active')},{label:t('withoutBranch'),value:noBranch,hint:noBranch?t('noBranchHint'):t('allAssigned'),icon:'pin',onClick:()=>kpi('without-branch')},{label:t('withoutProfile'),value:noProfile,hint:noProfile?t('missingProfileHint'):t('allProfiles'),icon:'doctor',onClick:()=>kpi('without-profile')}]}/>
      <section className="staff-filters"><div className="staff-status-tabs" role="tablist" aria-label={t('status')}>{['all','active','deactivated'].map(value=><button type="button" role="tab" aria-selected={status===value} key={value} onClick={()=>update(setStatus,value)}>{t(value)}<span>{value==='all'?users.length:value==='active'?active:users.length-active}</span></button>)}</div>
        <div className="directory-filters"><label className="directory-search"><DirectoryIcon name="search"/><input aria-label={t('search')} placeholder={t('search')} value={search} onChange={event=>update(setSearch,event.target.value)}/></label>
          <div className="directory-filter"><ClinicSelect aria-label={t('role')} value={roleId} onChange={event=>update(setRoleId,event.target.value)} options={[{value:'all',label:t('allRoles')},...directory.roles.map(role=>({value:role.id,label:role.name}))]} indicator={<DirectoryIcon name="down"/>}/></div>
          <div className="directory-filter"><ClinicSelect aria-label={t('branches')} value={branch} onChange={event=>update(setBranch,event.target.value)} options={[{value:'all',label:t('allBranches')},...(directory?.branches??[]).map(branch=>branch.name)]} indicator={<DirectoryIcon name="down"/>}/></div>
        </div>
      </section>
      {filter&&<div className="directory-filter-chip">{t(filter==='without-branch'?'withoutBranch':filter==='without-profile'?'withoutProfile':'activeStaff')}<button onClick={()=>setParams({})} aria-label={t('clear')}>×</button></div>}
      {rows.length?<section className="directory-table-panel"><div className="directory-table-scroll"><table className="directory-table staff-users-table"><colgroup>{[260,240,210,140,130,146].map((width,index)=><col key={index} style={{width:width/1126*100+'%'}}/>)}</colgroup><thead><tr>{[['name','user'],['role','role'],['branches','branches'],['doctor','doctor'],['status','status'],['actions','actions']].map(([key,label])=><th key={key} scope="col" aria-sort={sort.key===key?(sort.descending?'descending':'ascending'):undefined}>{key==='actions'?t(label):<button onClick={()=>setSort({key,descending:sort.key===key?!sort.descending:false})}>{t(label)}<DirectoryIcon name="sort"/></button>}</th>)}</tr></thead>
        <tbody>{shown.map(user=>{const role=roleFor(directory,user),doctor=directory.doctors.find(item=>item.userId===user.id);return <tr key={user.id}><td><Link className="directory-name" to={'/clinic/users/'+user.id}>{userName(user,arabic)}</Link><small>{user.email}</small></td><td>{role?.name??user.role}{!role?.isActive&&<StaffStatus>{t('roleOff')}</StaffStatus>}</td><td>{user.branches.join(', ')||'—'}</td><td>{doctor&&<Link className="staff-doctor-link" to={'/clinic/doctors/'+doctor.id}><StaffStatus info>{t('doctorProfile')}</StaffStatus></Link>}</td><td><StaffStatus active={user.isActive}>{t(user.isActive?'active':'deactivated')}</StaffStatus></td><td><Link className="clinic-button" to={'/clinic/users/'+user.id}>{t('open')}</Link></td></tr>})}</tbody></table></div>
        <footer className="staff-table-footer"><span>{shown.length} {t('of')} {rows.length} {t('shown')}</span>{rows.length>11&&<div><ClinicButton disabled={!currentPage} onClick={()=>setPage(currentPage-1)}>{t('previous')}</ClinicButton><span>{currentPage+1} / {Math.ceil(rows.length/11)}</span><ClinicButton disabled={(currentPage+1)*11>=rows.length} onClick={()=>setPage(currentPage+1)}>{t('next')}</ClinicButton></div>}</footer>
      </section>:<section className="directory-empty"><DirectoryIcon name="empty"/><h2>{t('noMatches')}</h2><p>{t('noMatchesHint')}</p><ClinicButton onClick={clear}>{t('clear')}</ClinicButton></section>}
      {creating&&<UserForm directory={directory} t={t} onClose={()=>navigate('/clinic/users')} onSaved={user=>navigate('/clinic/users/'+user.id,{state:{saved:true}})}/>}
    </>}
  </StaffShell>
}
