import {useState} from 'react'
import {Link,useLocation,useParams} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import useClinicDirectoryQuery from '../../../shared/hooks/useClinicDirectoryQuery'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import ClinicButton from '../../../shared/components/ClinicButton'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import PermissionGuard from '../../auth/components/PermissionGuard'
import usePermission from '../../auth/hooks/usePermission'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import StaffShell from '../components/StaffShell'
import StaffIcon from '../components/StaffIcon'
import StaffStatus from '../components/StaffStatus'
import StaffHistory from '../components/StaffHistory'
import UserForm from '../components/UserForm'
import UserActionDialog from '../components/UserActionDialog'
import PermissionSummary from '../components/PermissionSummary'
import useStaffMutation from '../hooks/useStaffMutation'
import {assignBranch,effectivePermissions} from '../services/staffService'
import {staffText} from '../constants/staffCopy'
import {roleFor,userName} from '../constants/staffData'

export default function UserDetailsPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=staffText(arabic),{userId,tab:requestedTab}=useParams(),location=useLocation()
  const query=useClinicDirectoryQuery(),directory=query.data,user=directory?.users.find(user=>user.id===userId)
  const [dialog,setDialog]=useState(null),[notice,setNotice]=useState(location.state?.saved??false)
  const mutation=useStaffMutation(assignBranch,{onSuccess:()=>setNotice(true)}),canAssign=usePermission(PERMISSIONS.staffAssign)
  const role=user?roleFor(directory,user):null,permissions=user?effectivePermissions(directory,user):[]
  const date=value=>value?new Date(value).toLocaleDateString(arabic?'ar-EG':'en-US',{month:'short',day:'numeric',year:'numeric'}):'—'
  function saved(){setDialog(null);setNotice(true)}
  const doctor=directory?.doctors.find(doctor=>doctor.userId===userId)
  const tabs=[['account','Account','الحساب'],['branches','Branches','الفروع'],['permissions','Permissions','الصلاحيات'],...(user?.roleId==='doctor'?[['doctor','Doctor profile','ملف الطبيب']]:[]),['history','History','السجل']]
  const tab=tabs.some(([id])=>id===requestedTab)?requestedTab:'account'
  const base='/clinic/users/'+userId
  return <StaffShell title={user?`${t('users')} › ${userName(user,arabic)}`:t('users')}>
    {query.isPending?<p role="status">{t('loading')}</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:!user?<section className="directory-empty"><h1>{t('notFound')}</h1><Link to="/clinic/users">{t('backUsers')}</Link></section>:<>
      {notice&&<p className="directory-save-notice" role="status">{t('saved')}</p>}
      <section className="doctor-hero"><div className="doctor-banner"/><div className="doctor-hero-body"><div className="doctor-avatar">{user.name.split(' ').filter(word=>word!=='Dr.').slice(0,2).map(word=>word[0]).join('')}</div><div className="doctor-hero-copy"><div className="doctor-name"><h1>{userName(user,arabic)}</h1><StaffStatus active={user.isActive}>{t(user.isActive?'active':'deactivated')}</StaffStatus><StaffStatus info>{role?.name??user.role}</StaffStatus></div><p>{user.email}</p><div className="doctor-meta"><span><DirectoryIcon name="pin"/>{user.branches.length} {t('branches').toLowerCase()}</span><span><StaffIcon name="key"/>{permissions.length} {t('permissions')}</span><span><StaffIcon name="calendar"/>{t('since')} {date(user.createdAt)}</span></div></div>
        <div className="doctor-hero-actions"><PermissionGuard permission={PERMISSIONS.usersUpdate}><ClinicButton size="medium" onClick={()=>setDialog('edit')}><DirectoryIcon name="edit"/>{t('edit')}</ClinicButton><ClinicButton size="medium" onClick={()=>setDialog('reset')}><StaffIcon name="reset"/>{t('resetPassword')}</ClinicButton></PermissionGuard><PermissionGuard permission={PERMISSIONS.usersDeactivate}><ClinicButton size="medium" onClick={()=>setDialog('active')}><DirectoryIcon name="power"/>{t(user.isActive?'deactivate':'reactivate')}</ClinicButton></PermissionGuard></div>
      </div><nav className="staff-record-tabs" aria-label={t('users')}>{tabs.map(([id,en,ar])=><Link key={id} to={id==='account'?base:base+'/'+id} aria-current={tab===id?'page':undefined}>{arabic?ar:en}{id==='branches'&&<span>{user.branches.length}</span>}{id==='permissions'&&<span>{permissions.length}</span>}</Link>)}</nav></section>
      {!user.isActive&&<p className="directory-alert directory-inactive-alert">{t('inactiveAccountHint')}</p>}
      {tab==='account'&&<><section className="directory-card"><div className="staff-card-heading"><i><StaffIcon name="account"/></i><div><h2>{t('account')}</h2><p>{t('accountHint')}</p></div></div><dl className="staff-account-grid staff-account-wide"><div><dt>{t('name')}</dt><dd>{userName(user,arabic)}</dd></div><div><dt>{t('email')}</dt><dd>{user.email}</dd></div><div><dt>{t('phone')}</dt><dd>{user.phone||'—'}</dd></div><div><dt>{t('role')}</dt><dd><PermissionGuard permission={PERMISSIONS.rolesRead} fallback={role?.name}><Link to={'/clinic/roles/'+role?.id}>{role?.name??user.role}</Link></PermissionGuard></dd></div><div><dt>{t('status')}</dt><dd><StaffStatus active={user.isActive}>{t(user.isActive?'active':'deactivated')}</StaffStatus></dd></div><div><dt>{t('created')}</dt><dd>{date(user.createdAt)}</dd></div><div><dt>{t('password')}</dt><dd className="directory-muted">{t('passwordHint')}</dd></div></dl></section>{!user.branches.length&&<p className="directory-alert">{t('noBranchHint')} <Link to={base+'/branches'}>{t('branchAssignments')}</Link></p>}</>}
      {tab==='branches'&&<section className="directory-card"><div className="staff-card-heading"><i><StaffIcon name="pinLarge"/></i><div><h2>{t('branchAssignments')} <span className="staff-count">{user.branches.length}</span></h2><p>{t('branchAssignmentsHint')}</p></div></div>
          {!user.branches.length&&<p className="directory-alert">{t('noBranchHint')}</p>}
          <div className="directory-table-scroll"><table className="directory-table staff-branch-table"><thead><tr><th scope="col">{t('branches')}</th><th scope="col">{t('worksHere')}</th><th scope="col">{t('since')}</th></tr></thead><tbody>{directory.branches.map(branch=>{const assigned=user.branches.includes(branch.name);return <tr key={branch.name}><td>{branch.name} {!branch.isActive&&<small>({t('inactiveBranch')})</small>}</td><td><label className="staff-switch-label"><button role="switch" aria-label={`${t('worksHere')} ${branch.name}`} aria-checked={assigned} disabled={!branch.isActive||!canAssign||mutation.isPending} className="staff-switch" onClick={()=>mutation.mutate({id:user.id,branch:branch.name,assigned:!assigned})}><span/></button>{t(assigned?'worksHere':'notAssigned')}</label></td><td>{date(user.branchDates?.[branch.name])}</td></tr>})}</tbody></table></div>
          {mutation.isError&&<p role="alert" className="directory-field-error">{getErrorMessage(mutation.error)}</p>}
        </section>}
      {tab==='permissions'&&<section className="directory-card"><div className="staff-card-heading"><i><StaffIcon name="keyLarge"/></i><div><h2>{t('effectivePermissions')} <span className="staff-count">{permissions.length}</span></h2><p>{t('permissionHint')}</p></div><PermissionGuard permission={PERMISSIONS.rolesRead}><Link className="clinic-button" to={'/clinic/roles/'+role?.id}><StaffIcon name="shieldSmall"/>{arabic?'فتح الدور':'Open role'}</Link></PermissionGuard></div><PermissionSummary permissions={permissions} t={t}/></section>}
      {tab==='doctor'&&<section className="directory-card"><div className="staff-card-heading"><i><StaffIcon name="doctor"/></i><div><h2>{t('doctorProfile')}</h2><p>{arabic?'يُستخدم للجدولة والحجز وعلى المستندات.':'Used for scheduling, booking and on documents.'}</p></div>{doctor&&<Link className="clinic-button" to={'/clinic/doctors/'+doctor.id}>{arabic?'فتح ملف الطبيب':'Open doctor profile'}</Link>}</div>{doctor?<dl className="staff-account-grid staff-account-wide">{[['Specialty',directory.specialties.find(item=>item.id===doctor.specialtyId)?.name],['Clinical rank',doctor.clinicalRank],['Academic title',doctor.academicTitle],['Licence number',doctor.licenseNumber]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value||'—'}</dd></div>)}<div><dt>{t('status')}</dt><dd><StaffStatus active={doctor.isActive}>{t(doctor.isActive?'active':'deactivated')}</StaffStatus></dd></div></dl>:<div className="staff-record-placeholder"><h2>{arabic?'لا يوجد ملف طبيب بعد':'No doctor profile yet'}</h2><p className="directory-muted">{t('missingProfileHint')}</p><PermissionGuard permission={PERMISSIONS.doctorsCreate}><Link className="clinic-button" to="/clinic/doctors/new">{arabic?'إنشاء ملف الطبيب':'Create doctor profile'}</Link></PermissionGuard></div>}</section>}
      {tab==='history'&&<StaffHistory record={user} t={t}/>}
      {dialog==='edit'&&<UserForm key={user.id} user={user} directory={directory} t={t} onClose={()=>setDialog(null)} onSaved={saved}/>}
      {['reset','active'].includes(dialog)&&<UserActionDialog action={dialog} user={user} t={t} onClose={()=>setDialog(null)} onSaved={saved}/>}
    </>}
  </StaffShell>
}
