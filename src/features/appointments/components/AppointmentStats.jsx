import AppointmentIcon from './AppointmentIcon'
export default function AppointmentStats({ appointments, arabic }) {
  const count = status => appointments.filter(item => item.status === status).length
  const stats = [
    ['calendarWhite', arabic ? 'مواعيد اليوم' : 'Booked today', appointments.length, `${count('completed')} ${arabic ? 'مكتمل' : 'completed'} · ${count('confirmed')} ${arabic ? 'قادم' : 'upcoming'}`, 'primary'],
    ['pending', arabic ? 'بانتظار الموافقة' : 'Pending approval', count('pending'), arabic ? 'طلبات إلكترونية للمراجعة' : 'Online requests to review', 'info'],
    ['reschedule', arabic ? 'تحتاج إعادة جدولة' : 'Needs reschedule', count('reschedule'), arabic ? 'تتعارض مع استثناء بالجدول' : 'A schedule exception overlaps them', 'warn'],
    ['noShow', arabic ? 'معدل عدم الحضور' : 'No-show rate', `${Math.round(count('noshow') / Math.max(1, appointments.length + 1) * 100)}%`, `${count('noshow')} ${arabic ? 'من' : 'of'} ${appointments.length + 1} ${arabic ? 'موعد' : 'resolved'}`, 'critical'],
  ]
  return <div className="appointment-stats">{stats.map(([icon,label,value,description,tone]) => <article className={`appointment-stat appointment-stat-${tone}`} key={icon}><div><span className="appointment-stat-icon"><AppointmentIcon name={icon} /></span><h2>{label}</h2></div><strong>{value}</strong><p>{description}</p></article>)}</div>
}
