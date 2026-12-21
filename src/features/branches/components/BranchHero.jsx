import {Link} from 'react-router-dom'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import ClinicButton from '../../../shared/components/ClinicButton'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import BranchIcon from './BranchIcon'
import {branchDoctorCount,branchStaff,hoursSummary,managerOf,openDays,userDisplay} from '../constants/branchesData'

export default function BranchHero({directory,branch,tab,arabic,t,onEdit,onStatus}){
  const manager=managerOf(directory,branch),base='/clinic/branches/'+branch.id
  const counts={hours:openDays(branch)+'/7',exceptions:branch.exceptions.length,staff:branchStaff(directory,branch).length}
  const tabs=[['overview',t('overview')],['hours',t('workingHours')],['exceptions',t('exceptions')],['staff',t('staffTab')]]
  return <section className="doctor-hero"><div className="doctor-banner"/><div className="doctor-hero-body">
    <span className="doctor-avatar branch-avatar"><BranchIcon name="building" size={40}/></span>
    <div className="doctor-hero-copy"><div className="doctor-name"><h1>{branch.name}</h1><DirectoryBadge active={branch.isActive}>{t(branch.isActive?'active':'inactive')}</DirectoryBadge></div>
      <p><bdi>{branch.address||'—'}</bdi></p>
      <div className="doctor-meta">
        {branch.phone&&<span><BranchIcon name="phone"/><bdi>{branch.phone}</bdi></span>}
        {manager&&<span><BranchIcon name="user"/>{t('managerMeta',{name:userDisplay(manager,arabic)})}</span>}
        <span><BranchIcon name="users"/>{t('staffMeta',{n:counts.staff})}</span>
        <span><BranchIcon name="list"/>{t('doctorsMeta',{n:branchDoctorCount(directory,branch)})}</span>
        {openDays(branch)>0&&<span><DirectoryIcon name="clock"/>{t('openDays',{n:hoursSummary(branch,t)})}</span>}
      </div></div>
    <PermissionGuard permission={PERMISSIONS.branchesUpdate}><div className="doctor-hero-actions">
      {branch.isActive&&<ClinicButton size="medium" onClick={onEdit}><DirectoryIcon name="edit"/>{t('editDetails')}</ClinicButton>}
      <ClinicButton size="medium" onClick={onStatus}><DirectoryIcon name="power"/>{t(branch.isActive?'deactivate':'reactivate')}</ClinicButton></div></PermissionGuard>
  </div><nav className="doctor-tabs" aria-label={branch.name}>{tabs.map(([id,label])=><Link key={id} to={id==='overview'?base:base+'/'+id} aria-current={tab===id?'page':undefined}>{label}{id!=='overview'&&<span>{counts[id]}</span>}</Link>)}</nav></section>
}
