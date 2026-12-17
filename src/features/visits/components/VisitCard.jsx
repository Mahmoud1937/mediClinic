import {Link} from 'react-router-dom'
import ClinicAvatar from '../../../shared/components/ClinicAvatar'
import ClinicButton from '../../../shared/components/ClinicButton'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {doctors,initials} from '../../appointments/constants/appointments'
import {displayTime,elapsedMinutes} from '../constants/visits'
import VisitIcon from './VisitIcon'
import VisitStatusBadge from './VisitStatusBadge'

export default function VisitCard({visit,appointment,patients,t,arabic,now,onCheckIn,onStart,onCancel}){
  const item=visit??appointment,patient=patients.find(patient=>patient.id===item.patientId),doctor=doctors.find(doctor=>doctor.id===item.doctorId)
  if(!patient||!doctor)return null
  const pending=!!appointment
  const late=pending?elapsedMinutes(item.date+'T'+item.time+':00',now):visit.lateMinutes
  return <article className="visit-queue-card"><ClinicAvatar initials={initials(patient.name)} size="small"/><div>
    <div className="visit-queue-name">{pending&&<span>{appointment.time}</span>}<Link to={pending?'/clinic/appointments/'+item.id:'/clinic/visits/'+item.id}>{patient.name}</Link>
      {pending&&late>0&&<small className={'visit-small-tag '+(late>15?'visit-tone-warn':'visit-tone-neutral')}>{late} {t('past')}</small>}
      {visit?.status==='InProgress'&&<VisitStatusBadge status={visit.status} t={t}/>}
      {visit?.status==='Waiting'&&!visit.appointmentId&&<small className="visit-small-tag visit-tone-info">{t('walkInLabel')}</small>}
      {visit?.status==='Waiting'&&late>15&&<small className="visit-small-tag visit-tone-warn">{t('late')} {late} {t('min')}</small>}
    </div>
    <p>{doctor.name} · {pending?t(appointment.visitType):visit.status==='InProgress'?t('started')+' '+displayTime(visit.startedAt,arabic)+' · '+elapsedMinutes(visit.startedAt,now)+' '+t('min'):
      (visit.scheduledAt?t('booked')+' '+displayTime(visit.scheduledAt,arabic)+' · ':'')+t('arrived')+' '+displayTime(visit.checkedInAt,arabic)+' · '+t('waitingTime')+' '+elapsedMinutes(visit.checkedInAt,now)+' '+t('min')}</p>
    <div className="visit-queue-actions">{pending?<><PermissionGuard permission={PERMISSIONS.visitsCreate}><ClinicButton variant="primary" onClick={()=>onCheckIn(appointment)}><VisitIcon name="checkIn"/>{t('checkIn')}</ClinicButton></PermissionGuard><Link className="clinic-button" to={'/clinic/appointments/'+appointment.id}>{t('viewAppointment')}</Link></>:
      visit.status==='Waiting'?<><PermissionGuard permission={PERMISSIONS.visitsUpdate}><ClinicButton variant="primary" onClick={()=>onStart(visit)}><VisitIcon name="start"/>{t('start')}</ClinicButton><ClinicButton onClick={()=>onCancel(visit)}>{t('cancel')}</ClinicButton></PermissionGuard><Link className="clinic-button" to={'/clinic/visits/'+visit.id}>{t('open')}</Link></>:
      <Link className="clinic-button" to={'/clinic/visits/'+visit.id}>{t('openWorkspace')}</Link>}
    </div>
  </div></article>
}
