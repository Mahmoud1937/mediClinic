import {Link} from 'react-router-dom'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {roleFor} from '../../staff/constants/staffData'
import BranchCard from './BranchCard'
import {branchStaff,formatDate,userDisplay} from '../constants/branchesData'

export default function StaffTab({directory,branch,arabic,t}){
  const staff=branchStaff(directory,branch)
  return <BranchCard title={t('staffTitle',{name:branch.name})} icon="users" action={<PermissionGuard permission={PERMISSIONS.staffAssign}><Link className="clinic-button clinic-button-secondary clinic-button-small" to="/clinic/users">{t('manageAssignments')}</Link></PermissionGuard>}>
    {!staff.length?<p className="directory-muted">{t('noStaff')}</p>:<div className="directory-table-scroll"><table className="directory-table"><thead><tr>{['nameCol','role','account','assigned'].map(key=><th key={key} scope="col">{t(key)}</th>)}</tr></thead>
      <tbody>{staff.map(user=><tr key={user.id}><td><Link className="directory-text-link" to={'/clinic/users/'+user.id}><strong>{userDisplay(user,arabic)}</strong></Link>{user.id===branch.managerId&&<em className="branch-mgr">{t('managerBadge')}</em>}</td>
        <td>{roleFor(directory,user)?.name??user.role}</td><td><DirectoryBadge active={user.isActive}>{t(user.isActive?'active':'deactivated')}</DirectoryBadge></td><td>{formatDate(user.branchDates?.[branch.name],arabic)}</td></tr>)}</tbody></table></div>}
  </BranchCard>
}
