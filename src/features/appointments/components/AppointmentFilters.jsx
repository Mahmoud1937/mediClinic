import ClinicButton from '../../../shared/components/ClinicButton'
import { addDays, dateLabel, doctors, referenceDate, statusLabels } from '../constants/appointments'
import AppointmentIcon from './AppointmentIcon'
import ClinicSelect from '../../../shared/components/ClinicSelect'

export default function AppointmentFilters({ filters, onChange, counts, arabic }) {
  const set = (key,value) => onChange({ ...filters, [key]: value, page: 1 })
  return <section className="appointment-filters" aria-label={arabic ? 'تصفية المواعيد' : 'Appointment filters'}>
    <nav className="appointment-status-tabs" aria-label={arabic ? 'حالة الموعد' : 'Appointment status'}>{[['all', ['All','الكل']], ...Object.entries(statusLabels)].map(([id,labels]) => <button key={id} type="button" className={filters.status === id ? 'is-active' : ''} aria-pressed={filters.status === id} onClick={() => set('status', id)}>{labels[arabic ? 1 : 0]}<span className={`appointment-tab-count appointment-tab-count-${id}`}>{counts[id] ?? 0}</span></button>)}</nav>
    <div className="appointment-filter-controls">
      <label className="appointment-search"><AppointmentIcon name="search" /><input type="search" placeholder={arabic ? 'ابحث باسم المريض أو رقمه' : 'Search patient or MRN'} aria-label={arabic ? 'ابحث عن مريض' : 'Search patient or MRN'} value={filters.search} onChange={event => set('search',event.target.value)} /></label>
      <div className="appointment-day-controls"><ClinicButton className="appointment-chevron previous" aria-label={arabic ? 'اليوم السابق' : 'Previous day'} onClick={() => set('date',addDays(filters.date,-1))}><AppointmentIcon name="chevron" /></ClinicButton><label className="appointment-date-picker"><AppointmentIcon name="calendar" /><span>{filters.date === referenceDate ? arabic ? 'اليوم · ' : 'Today · ' : ''}{dateLabel(filters.date,arabic)}<input type="date" aria-label={arabic ? 'تاريخ المواعيد' : 'Appointment date'} value={filters.date} onChange={event => event.target.value && set('date',event.target.value)} /></span></label><ClinicButton className="appointment-chevron" aria-label={arabic ? 'اليوم التالي' : 'Next day'} onClick={() => set('date',addDays(filters.date,1))}><AppointmentIcon name="chevron" /></ClinicButton></div>
      <div className="appointment-select"><ClinicSelect aria-label={arabic ? 'نطاق التاريخ' : 'Date range'} value={filters.range} onChange={event => set('range',event.target.value)} options={[{value:'day',label:arabic?'اليوم':'Today'},{value:'all',label:arabic?'كل التواريخ':'All dates'}]} indicator={<AppointmentIcon name="down" />} /></div>
      <div className="appointment-select"><ClinicSelect aria-label={arabic ? 'الطبيب' : 'Doctor'} value={filters.doctor} onChange={event => set('doctor',event.target.value)} options={[{value:'all',label:arabic?'كل الأطباء':'All doctors'},...doctors.map(doctor=>({value:doctor.id,label:doctor.name}))]} indicator={<AppointmentIcon name="down" />} /></div>
      <div className="appointment-select"><ClinicSelect aria-label={arabic ? 'مصدر الحجز' : 'Booking source'} value={filters.source} onChange={event => set('source',event.target.value)} options={[{value:'all',label:arabic?'كل المصادر':'All sources'},'Reception','Online']} indicator={<AppointmentIcon name="down" />} /></div>
    </div>
  </section>
}
