import PermissionGuard from '../../auth/components/PermissionGuard'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import { Link } from 'react-router-dom'
import AppointmentIcon from './AppointmentIcon'
export default function AppointmentsHeader({ view, arabic }) {
  return <header className="appointments-page-header"><div className="clinic-page-header"><h1>{arabic?'المواعيد':'Appointments'}</h1><p>{arabic?'الحجوزات المخططة. الزيارة سجل منفصل يُنشأ عند تسجيل الحضور.':'Planned reservations. The visit itself is a separate record created at check-in.'}</p></div><div className="appointments-page-actions"><nav className="appointment-view-switch" aria-label={arabic?'عرض المواعيد':'Appointment view'}><Link to="/clinic/appointments" aria-current={view==='list'?'page':undefined}>{arabic?'قائمة':'List'}</Link><Link to="/clinic/appointments/calendar" aria-current={view==='calendar'?'page':undefined}>{arabic?'تقويم':'Calendar'}</Link></nav><PermissionGuard permission={PERMISSIONS.appointmentsCreate}><Link className="clinic-button clinic-button-primary clinic-button-medium" to="/clinic/appointments/new"><AppointmentIcon name="plus" />{arabic?'موعد جديد':'New appointment'}</Link></PermissionGuard></div></header>
}
