import {Link} from 'react-router-dom'
import ClinicButton from '../../../shared/components/ClinicButton'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {statusLabels} from '../../appointments/constants/appointments'
import BranchCard from './BranchCard'
import {branchAppointments,branchDoctorCount,branchStaff,dayKeys,dayNames,doctorName,formatDateTime,managerOf,rangeLabel,todayKey,userDisplay,initialsOf} from '../constants/branchesData'
import {roleFor} from '../../staff/constants/staffData'

export const historyText=(entry,t,arabic)=>t(entry.action,Object.fromEntries(Object.entries(entry.values??{}).filter(([key])=>!key.endsWith('Ar')).map(([key,value])=>[key,arabic&&entry.values[key+'Ar']!==undefined?entry.values[key+'Ar']:value])))
export const statusBadge=(status,arabic)=><span className={'branch-status branch-status-'+status}>{statusLabels[status]?.[arabic?1:0]??status}</span>

export default function OverviewTab({directory,branch,records,arabic,t,onEdit,onManager,go}){
  const manager=managerOf(directory,branch),upcoming=records?branchAppointments(records,branch):[],staff=branchStaff(directory,branch),today=todayKey(),base='/clinic/branches/'+branch.id
  const patient=id=>records?.patients.find(item=>item.id===id)?.name??id
  const editable=branch.isActive
  return <div className="doctor-profile-columns"><div className="doctor-profile-main">
    <BranchCard title={t('detailsTitle')} subtitle={t('detailsHint')} icon="building" action={editable&&<PermissionGuard permission={PERMISSIONS.branchesUpdate}><ClinicButton onClick={onEdit}>{t('edit')}</ClinicButton></PermissionGuard>}>
      <dl className="doctor-details-grid">{[[t('name'),branch.name],[t('phone'),branch.phone?<bdi>{branch.phone}</bdi>:'—'],[t('address'),<bdi>{branch.address||'—'}</bdi>],[t('status'),t(branch.isActive?'active':'inactive')]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </BranchCard>
    <BranchCard title={t('managerTitle')} subtitle={t('managerHint')} icon="user" action={editable&&<PermissionGuard permission={PERMISSIONS.branchesUpdate}><ClinicButton onClick={onManager}>{t(manager?'changeManager':'setManager')}</ClinicButton></PermissionGuard>}>
      {manager?<div className="branch-person"><span className="branch-initials">{initialsOf(userDisplay(manager,arabic))}</span><div><strong>{userDisplay(manager,arabic)}</strong><small>{roleFor(directory,manager)?.name??manager.role} · <bdi>{manager.email}</bdi></small></div></div>:<p className="directory-muted">{t('noManagerYet')}</p>}
    </BranchCard>
    <BranchCard title={t('appointments')} subtitle={t('appointmentsHint',{n:upcoming.length})} icon="cal" action={<Link className="clinic-button clinic-button-secondary clinic-button-small" to="/clinic/appointments">{t('viewAll')}</Link>}>
      {!upcoming.length?<p className="directory-muted">{t('noAppointments')}</p>:<ul className="branch-appointments">{upcoming.slice(0,4).map(item=>{
        return <li key={item.id}><span className="branch-date"><small>{new Intl.DateTimeFormat(arabic?'ar-EG':'en-US',{month:'short'}).format(new Date(item.date+'T12:00:00'))}</small><strong>{new Date(item.date+'T12:00:00').getDate()}</strong></span>
          <div><strong>{patient(item.patientId)}</strong><small>{item.time} · {doctorName(item.doctorId)}</small></div>{statusBadge(item.status,arabic)}
          <Link className="clinic-button clinic-button-ghost clinic-button-small" to={'/clinic/appointments/'+item.id}>{t('open')}</Link></li>})}</ul>}
    </BranchCard></div>
    <aside className="doctor-profile-side">
      <BranchCard title={t('openingHours')} subtitle={t('hoursCardHint')} icon="clock" action={editable&&<PermissionGuard permission={PERMISSIONS.branchesManageHours}><ClinicButton onClick={()=>go('hours')}>{t('editHours')}</ClinicButton></PermissionGuard>}>
        <ul className="branch-hours-list">{dayKeys.slice(1).concat(dayKeys[0]).map(key=>{const ranges=branch.hours[key].filter(item=>item.active)
          return <li key={key} className={key===today?'is-today':''}><span>{dayNames[key][arabic?1:0]}{key===today&&<em>{t('today')}</em>}</span><span dir="ltr">{ranges.length?ranges.map(rangeLabel).join(' · '):<span className="directory-muted">{t('closed')}</span>}</span></li>})}</ul>
      </BranchCard>
      <BranchCard title={t('team')} subtitle={t('teamHint',{staff:staff.length,doctors:branchDoctorCount(directory,branch)})} icon="users" action={<ClinicButton onClick={()=>go('staff')}>{t('viewAllN',{n:staff.length})}</ClinicButton>}>
        {!staff.length?<p className="directory-muted">{t('noStaff')}</p>:<ul className="branch-team">{staff.slice(0,4).map(user=><li key={user.id}><span className="branch-initials">{initialsOf(userDisplay(user,arabic))}</span><span>{userDisplay(user,arabic)}</span>{user.id===branch.managerId&&<em className="branch-mgr">{t('managerBadge')}</em>}</li>)}</ul>}
      </BranchCard>
      <BranchCard title={t('history')} subtitle={t('historyHint')}>
        {!branch.history.length?<p className="directory-muted">{t('noHistory')}</p>:<ol className="doctor-history">{[...branch.history].reverse().slice(0,6).map(entry=><li key={entry.id}><strong>{historyText(entry,t,arabic)}</strong><small>{entry.actor} · {formatDateTime(entry.at,arabic)}</small></li>)}</ol>}
      </BranchCard></aside></div>
}
