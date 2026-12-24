import {useState} from 'react'
import ClinicButton from '../../../shared/components/ClinicButton'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'

export default function DoctorRecordTable({doctor,kind,t,onAdd,onEdit,onDelete}){
  const [sort,setSort]=useState({key:kind==='education'?'graduationYear':'fromYear',desc:true})
  const columns=kind==='education'?[['degree','degree'],['university','universityName'],['graduated','graduationYear'],['countryLabel','country']]:[['position','position'],['organization','organizationName'],['years','fromYear']]
  const rows=[...doctor[kind]].sort((a,b)=>String(a[sort.key]).localeCompare(String(b[sort.key]))*(sort.desc?-1:1))
  return <section className="directory-card doctor-record-card"><header><h2>{t(kind)}</h2><PermissionGuard permission={PERMISSIONS.doctorsUpdate}><ClinicButton variant="primary" onClick={onAdd}><DirectoryIcon name="doctorPlus"/>{t(kind==='education'?'addEducation':'addExperience')}</ClinicButton></PermissionGuard></header>
    {!rows.length?<div className="directory-empty"><h2>{t(kind==='education'?'noEducation':'noExperience')}</h2><PermissionGuard permission={PERMISSIONS.doctorsUpdate}><ClinicButton onClick={onAdd}>{t(kind==='education'?'addEducation':'addExperience')}</ClinicButton></PermissionGuard></div>:
    <div className="directory-table-scroll"><table className="directory-table"><thead><tr>{columns.map(([label,key])=><th scope="col" key={key}><button onClick={()=>setSort(current=>({key,desc:current.key===key?!current.desc:false}))}>{t(label)}<DirectoryIcon name="sort"/></button></th>)}<th scope="col">{t('actions')}</th></tr></thead><tbody>{rows.map(row=><tr key={row.id}>
      {kind==='education'?<><td><strong>{row.degree}</strong></td><td>{row.universityName}{row.facultyName&&<small>{row.facultyName}</small>}</td><td>{row.graduationYear||'—'}</td><td>{row.country||'—'}</td></>:
        <><td><strong>{row.position}</strong>{row.isCurrent&&<DirectoryBadge current>{t('current')}</DirectoryBadge>}{row.description&&<small>{row.description}</small>}</td><td>{row.organizationName}</td><td>{row.fromYear||'—'} – {row.isCurrent?t('now'):row.toYear||'—'}</td></>}
      <td><PermissionGuard permission={PERMISSIONS.doctorsUpdate}><div className="directory-row-actions"><button className="directory-icon-button" aria-label={t('edit')} onClick={()=>onEdit(row)}><DirectoryIcon name="editSmall"/></button><button className="directory-icon-button" aria-label={t('delete')} onClick={()=>onDelete(row)}><DirectoryIcon name="doctorDelete"/></button></div></PermissionGuard></td>
    </tr>)}</tbody></table></div>}
  </section>
}
