import ClinicButton from '../../../shared/components/ClinicButton'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import BranchCard from './BranchCard'
import BranchIcon from './BranchIcon'
import {dayKeys,dayNames,rangeLabel} from '../constants/branchesData'

export default function HoursTab({branch,arabic,t,onAdd,onEdit,onDelete}){
  const editable=branch.isActive,i=arabic?1:0
  return <BranchCard title={t('weekly')} subtitle={t('hoursCardHint')} icon="clock" action={editable&&<PermissionGuard permission={PERMISSIONS.branchesManageHours}><ClinicButton variant="primary" onClick={()=>onAdd()}><DirectoryIcon name="plusSmall"/>{t('addHours')}</ClinicButton></PermissionGuard>}>
    {!editable&&<p className="directory-muted">{t('inactiveReadonly')}</p>}
    <ul className="branch-week">{dayKeys.map(key=><li key={key}><strong>{dayNames[key][i]}</strong>
      <div className="branch-ranges">{branch.hours[key].length?branch.hours[key].map(item=><span key={item.id} className={'branch-range'+(item.active?'':' is-inactive')}><bdi dir="ltr">{rangeLabel(item)}</bdi>
        {editable&&<PermissionGuard permission={PERMISSIONS.branchesManageHours}><button type="button" aria-label={t('editRange',{range:rangeLabel(item)})} onClick={()=>onEdit(key,item)}><DirectoryIcon name="editSmall"/></button>
          <button type="button" aria-label={t('deleteRange',{range:rangeLabel(item)})} onClick={()=>onDelete(key,item)}><DirectoryIcon name="delete"/></button></PermissionGuard>}</span>)
        :<span className="directory-muted">{t('closed')}</span>}</div>
      {editable&&<PermissionGuard permission={PERMISSIONS.branchesManageHours}><button type="button" className="directory-icon-button" aria-label={t('addHoursDay',{day:dayNames[key][i]})} onClick={()=>onAdd(key)}><DirectoryIcon name="plusSmall"/></button></PermissionGuard>}</li>)}</ul>
  </BranchCard>
}
