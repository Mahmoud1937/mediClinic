import {Link} from 'react-router-dom'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryBadge from '../../../shared/components/DirectoryBadge'
import {doctorUser,doctorSpecialty} from '../../../shared/constants/clinicDirectoryData'

export default function DoctorsTable({directory,rows,arabic,t,onSort}){
  return <div className="directory-table-panel doctor-directory-table"><div className="directory-table-scroll"><table className="directory-table"><thead><tr>
    {['doctor','specialty','rank','branches','status','actions'].map(key=><th key={key} scope="col">{key==='actions'?t(key):<button onClick={()=>onSort(key)}>{t(key)}<DirectoryIcon name="sort"/></button>}</th>)}
  </tr></thead><tbody>{rows.map(doctor=>{const user=doctorUser(directory,doctor),specialty=doctorSpecialty(directory,doctor);return <tr key={doctor.id}>
    <td><Link className="directory-name" to={'/clinic/doctors/'+doctor.id}>{arabic?user.nameAr:user.name}</Link><small>{doctor.licenseNumber||'—'}</small></td>
    <td>{arabic?specialty.nameAr:specialty.name}</td><td>{t(doctor.clinicalRank)}{doctor.academicTitle&&<small>{t(doctor.academicTitle)}</small>}</td>
    <td>{user.branches.join(', ')||'—'}</td><td><DirectoryBadge active={doctor.isActive}>{t(doctor.isActive?'active':'inactive')}</DirectoryBadge></td>
    <td><Link className="clinic-button" to={'/clinic/doctors/'+doctor.id}>{t('open')}</Link></td>
  </tr>})}</tbody></table></div></div>
}
