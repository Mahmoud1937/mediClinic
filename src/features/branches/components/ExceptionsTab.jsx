import ClinicButton from '../../../shared/components/ClinicButton'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import BranchCard from './BranchCard'
import {exceptionConflicts,formatDateTime} from '../constants/branchesData'

export default function ExceptionsTab({branch,records,arabic,t,onAdd,onReview,onDelete}){
  const editable=branch.isActive
  return <BranchCard title={t('exceptionsTitle')} icon="cal" action={editable&&<PermissionGuard permission={PERMISSIONS.branchesManageHours}><ClinicButton variant="primary" onClick={onAdd}><DirectoryIcon name="plusSmall"/>{t('addException')}</ClinicButton></PermissionGuard>}>
    {!editable&&<p className="directory-muted">{t('inactiveReadonly')}</p>}
    {!branch.exceptions.length?<p className="directory-muted">{t('noExceptions')}</p>:<div className="directory-table-scroll"><table className="directory-table"><thead><tr>{['type','starts','ends','conflicts'].map(key=><th key={key} scope="col">{t(key)}</th>)}<th scope="col"><span className="branch-sr">{t('actions')}</span></th></tr></thead>
      <tbody>{branch.exceptions.map(item=>{const conflicts=records?exceptionConflicts(records,branch,item):[]
        return <tr key={item.id}><td><strong>{t(item.type==='closed'?'closedType':'extraType')}</strong><small>{item.reason}</small></td><td>{formatDateTime(item.start,arabic)}</td><td>{formatDateTime(item.end,arabic)}</td>
          <td>{conflicts.length?<ClinicButton onClick={()=>onReview(item,conflicts)}><span className="branch-warn-badge">{t('toReview',{n:conflicts.length})}</span></ClinicButton>:<span className="directory-muted">{t('none')}</span>}</td>
          <td>{editable&&<PermissionGuard permission={PERMISSIONS.branchesManageHours}><button type="button" className="directory-icon-button" aria-label={t('deleteException')} onClick={()=>onDelete(item)}><DirectoryIcon name="delete"/></button></PermissionGuard>}</td></tr>})}</tbody></table></div>}
  </BranchCard>
}
