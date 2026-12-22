import {useEffect,useState} from 'react'
import {Link,useParams,useLocation,useBlocker} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import useClinicDirectoryQuery from '../../../shared/hooks/useClinicDirectoryQuery'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import ClinicButton from '../../../shared/components/ClinicButton'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import PermissionGuard from '../../auth/components/PermissionGuard'
import usePermission from '../../auth/hooks/usePermission'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import StaffShell from '../components/StaffShell'
import StaffStatus from '../components/StaffStatus'
import StaffIcon from '../components/StaffIcon'
import StaffHistory from '../components/StaffHistory'
import RoleForm from '../components/RoleForm'
import PermissionEditor from '../components/PermissionEditor'
import useStaffMutation from '../hooks/useStaffMutation'
import {setRoleActive,saveRolePermissions} from '../services/staffService'
import {staffText} from '../constants/staffCopy'
import {permissionCatalog} from '../constants/permissionCatalog'
import {userName} from '../constants/staffData'

function RoleDetails({role,directory,t,arabic}){
  const location=useLocation(),[dialog,setDialog]=useState(null),[draft,setDraft]=useState(null),[notice,setNotice]=useState(location.state?.saved??false)
  const canManage=usePermission(PERMISSIONS.rolesManage),values=draft??role.permissions
  const dirty=[...values].sort().join()!==[...role.permissions].sort().join(),blocker=useBlocker(dirty)
  const permissionsMutation=useStaffMutation(saveRolePermissions,{onSuccess:()=>{setDraft(null);setNotice(true)}})
  const activeMutation=useStaffMutation(setRoleActive,{onSuccess:()=>{setDialog(null);setNotice(true)}})
  const {tab:requestedTab}=useParams(),tab=['permissions','people','history'].includes(requestedTab)?requestedTab:'permissions'
  const users=directory.users.filter(user=>user.roleId===role.id)
  useEffect(()=>{
    if(!dirty)return
    const beforeUnload=event=>{event.preventDefault();event.returnValue=''}
    window.addEventListener('beforeunload',beforeUnload);return()=>window.removeEventListener('beforeunload',beforeUnload)
  },[dirty])
  const busy=permissionsMutation.isPending||activeMutation.isPending
  return <>
    {notice&&<p className="directory-save-notice" role="status">{t('saved')}</p>}
    <section className="doctor-hero"><div className="doctor-banner"/><div className="doctor-hero-body"><div className="doctor-avatar"><StaffIcon name="heroShield"/></div><div className="doctor-hero-copy"><div className="doctor-name"><h1>{role.name}</h1><StaffStatus active={role.isActive}>{t(role.isActive?'active':'inactive')}</StaffStatus><code className="staff-code">{role.code}</code></div><div className="doctor-meta"><span><StaffIcon name="people"/>{users.filter(user=>user.isActive).length} {t('activeAccounts')}</span><span><StaffIcon name="key"/>{role.permissions.length} {t('of')} {permissionCatalog.length} {t('permissions')}</span></div></div>
      <PermissionGuard permission={PERMISSIONS.rolesManage}><div className="doctor-hero-actions"><ClinicButton size="medium" onClick={()=>setDialog('edit')}><DirectoryIcon name="edit"/>{t('edit')}</ClinicButton><ClinicButton size="medium" onClick={()=>setDialog('active')}><DirectoryIcon name="power"/>{t(role.isActive?'deactivate':'reactivate')}</ClinicButton></div></PermissionGuard>
    </div><nav className="staff-record-tabs" aria-label={t('roles')}>{[['permissions',t('permissions'),role.permissions.length],['people',t('people'),users.length],['history',t('history')]].map(([id,label,count])=><Link key={id} to={'/clinic/roles/'+role.id+(id==='permissions'?'':'/'+id)} aria-current={tab===id?'page':undefined}>{label}{count!==undefined&&<span>{count}</span>}</Link>)}</nav></section>
    {tab==='permissions'&&<section className="directory-card staff-permissions-card"><header><h2>{arabic?'الصلاحيات':'Permissions'} {dirty&&<small className="staff-dirty">{t('unsaved')}</small>}</h2>{dirty&&<PermissionGuard permission={PERMISSIONS.rolesManage}><div className="directory-actions"><ClinicButton disabled={!dirty||busy} onClick={()=>{setDraft(null);permissionsMutation.reset()}}>{t('discard')}</ClinicButton><ClinicButton variant="primary" disabled={!dirty||busy} onClick={()=>permissionsMutation.mutate({id:role.id,permissions:values})}>{t('savePermissions')}</ClinicButton></div></PermissionGuard>}</header>
      {permissionsMutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(permissionsMutation.error)}</p>}
      <PermissionEditor values={values} onChange={value=>{setDraft(value);setNotice(false)}} disabled={!canManage||busy} arabic={arabic} t={t}/>
    </section>}
    {tab==='people'&&<section className="directory-card"><h2>{t('peopleWithRole')} <span className="staff-count">{users.length}</span></h2>{users.length?<table className="directory-table staff-role-people"><thead><tr><th>{t('user')}</th><th>{t('status')}</th></tr></thead><tbody>{users.map(user=><tr key={user.id}><td><Link className="directory-name" to={'/clinic/users/'+user.id}>{userName(user,arabic)}</Link></td><td><StaffStatus active={user.isActive}>{t(user.isActive?'active':'deactivated')}</StaffStatus></td></tr>)}</tbody></table>:<p className="directory-muted">{t('noRolePeople')}</p>}</section>}
    {tab==='history'&&<StaffHistory record={role} t={t}/>}
    {dialog==='edit'&&<RoleForm role={role} t={t} onClose={()=>setDialog(null)} onSaved={()=>{setDialog(null);setNotice(true)}}/>}
    {dialog==='active'&&<DirectoryDialog title={`${t(role.isActive?'deactivate':'reactivate')} ${role.name}?`} width={480} onClose={()=>setDialog(null)} actionLabel={t(role.isActive?'deactivate':'reactivate')} cancelLabel={t('cancel')} closeLabel={t('close')} danger={role.isActive} busy={activeMutation.isPending} onSubmit={event=>{event.preventDefault();activeMutation.mutate({id:role.id,isActive:!role.isActive})}}><p>{t(role.isActive?'roleDeactivateHint':'reactivateHint')}</p>{activeMutation.isError&&<p role="alert" className="directory-field-error">{getErrorMessage(activeMutation.error)}</p>}</DirectoryDialog>}
    {blocker.state==='blocked'&&<DirectoryDialog title={t('unsaved')} width={480} onClose={()=>blocker.reset()} actionLabel={t('discard')} cancelLabel={t('stay')} closeLabel={t('close')} onSubmit={event=>{event.preventDefault();blocker.proceed()}}><p>{t('unsavedHint')}</p></DirectoryDialog>}
  </>
}
export default function RoleDetailsPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=staffText(arabic),{roleId}=useParams(),query=useClinicDirectoryQuery(),role=query.data?.roles.find(role=>role.id===roleId)
  return <StaffShell roles title={role?`${t('roles')} › ${role.name}`:t('roles')}>
    {query.isPending?<p role="status">{t('loading')}</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:!role?<section className="directory-empty"><h1>{t('notFound')}</h1><Link to="/clinic/roles">{t('backRoles')}</Link></section>:<RoleDetails key={role.id} role={role} directory={query.data} t={t} arabic={arabic}/>}
  </StaffShell>
}
