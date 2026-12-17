import {Link} from 'react-router-dom'
import ClinicAvatar from '../../../shared/components/ClinicAvatar'
import {doctors,initials,dateLabel} from '../../appointments/constants/appointments'
import {displayTime,localDay} from '../constants/visits'
import VisitStatusBadge from './VisitStatusBadge'

export default function VisitTable({rows,patients,t,arabic,completed=false,onSort}){
  return <div className="visits-table-scroll"><table className="visits-table"><thead><tr>
    {(completed?['patient','doctor','checkedIn','finished','actions']:['checkedIn','patient','doctor','type','status','actions']).map(key=><th key={key} scope="col">{key==='checkedIn'&&onSort?<button onClick={onSort}>{t(key)} ↕</button>:t(key)}</th>)}
  </tr></thead><tbody>{rows.map(visit=>{const patient=patients.find(item=>item.id===visit.patientId),doctor=doctors.find(item=>item.id===visit.doctorId);if(!patient||!doctor)return null;return <tr key={visit.id}>
    {completed?<><td><Link to={'/clinic/visits/'+visit.id}>{patient.name}</Link></td><td>{doctor.name}</td><td>{displayTime(visit.checkedInAt,arabic)}</td><td>{displayTime(visit.endedAt,arabic)}</td></>:
      <><td><strong>{dateLabel(localDay(visit.checkedInAt),arabic)}</strong><small>{displayTime(visit.checkedInAt,arabic)}</small></td>
        <td><div className="visit-patient-cell"><ClinicAvatar initials={initials(patient.name)} size="small"/><Link to={'/clinic/visits/'+visit.id}>{patient.name}</Link></div></td>
        <td>{doctor.name}<small>{visit.branch}</small></td><td>{t(visit.visitType)}<small>{t(visit.appointmentId?'booked':'walkInLabel')}</small></td><td><VisitStatusBadge status={visit.status} t={t}/></td></>}
    <td><Link className="clinic-button" to={'/clinic/visits/'+visit.id}>{t('open')}</Link></td>
  </tr>})}</tbody></table></div>
}
