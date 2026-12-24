import ClinicButton from '../../../shared/components/ClinicButton'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {formatDateTime} from '../../branches/constants/branchesData'
import {doctorExceptionConflicts} from '../constants/doctorScheduleData'

export default function DoctorExceptions({directory,doctor,records,t,arabic,onAdd,onDelete,onReview}){
  const now=new Date(),upcoming=(doctor.exceptions??[]).filter(item=>new Date(item.end)>=now).sort((a,b)=>a.start.localeCompare(b.start)),past=(doctor.exceptions??[]).filter(item=>new Date(item.end)<now).sort((a,b)=>b.start.localeCompare(a.start)).slice(0,5)
  return <section className="directory-card"><header className="doctor-section-header"><span className="doctor-icon-tile"><DirectoryIcon name="exceptionIcon"/></span><div><h2>{t('exceptionsTitle')} <span className="doctor-count">{upcoming.length}</span></h2><p>{t('exceptionsHint')}</p></div><PermissionGuard permission={PERMISSIONS.doctorsUpdate}><ClinicButton onClick={onAdd}><DirectoryIcon name="plusSmall"/>{t('addException')}</ClinicButton></PermissionGuard></header>
    {!upcoming.length&&!past.length?<p className="directory-empty">{t('noExceptions')}</p>:<div className="directory-table-scroll"><table className="directory-table doctor-blue-table"><thead><tr>{['type','branch','starts','ends','conflictingBookings','actions'].map(key=><th key={key}>{t(key)}</th>)}</tr></thead><tbody>{[...upcoming,...past].map(item=>{const branch=directory.branches.find(branch=>branch.id===item.branchId),conflicts=records&&branch?doctorExceptionConflicts(records,doctor,item,branch):[],isPast=new Date(item.end)<now
      return <tr key={item.id}><td><strong>{t(item.type==='unavailable'?'unavailableType':item.type)}</strong><small>{item.reason}</small></td><td>{arabic?branch?.nameAr||branch?.name:branch?.name}</td><td>{formatDateTime(item.start,arabic)}</td><td>{formatDateTime(item.end,arabic)}</td><td>{conflicts.length?<PermissionGuard permission={PERMISSIONS.doctorsUpdate} fallback={conflicts.length}><button className="directory-text-link" onClick={()=>onReview(item,conflicts)}>{t('reviewConflicts')} ({conflicts.length})</button></PermissionGuard>:t('none')}</td><td>{isPast?<DirectoryBadge>{t('past')}</DirectoryBadge>:<PermissionGuard permission={PERMISSIONS.doctorsUpdate}><button className="directory-icon-button" aria-label={t('deleteException')} onClick={()=>onDelete(item)}><DirectoryIcon name="delete"/></button></PermissionGuard>}</td></tr>})}</tbody></table></div>}
  </section>
}
