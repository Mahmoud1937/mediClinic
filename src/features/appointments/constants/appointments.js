export const referenceDate = '2026-12-15'
export const statusLabels = {
  pending: ['Pending approval', 'بانتظار الموافقة'], confirmed: ['Confirmed', 'مؤكد'],
  reschedule: ['Needs reschedule', 'يحتاج إعادة جدولة'], cancelled: ['Cancelled', 'ملغي'],
  noshow: ['No-show', 'لم يحضر'], completed: ['Completed', 'مكتمل'],
}
export const doctors = [
  { id: 'karim', name: 'Dr. Karim Nabil', specialty: 'Dermatology', branch: 'Downtown', initials: 'KN' },
  { id: 'sara', name: 'Dr. Sara Fawzy', specialty: 'Cardiology', branch: 'Downtown', initials: 'SF' },
  { id: 'hany', name: 'Dr. Hany Samir', specialty: 'Pediatrics', branch: 'Northgate', initials: 'HS' },
]
export const patients = [
  ['ahmed-samy', 'Ahmed Samy', '010198', '+20 100 555 0100', 35, 'Male'],
  ['mona-adel', 'Mona Adel', '010231', '+20 100 555 0142', 34, 'Female'],
  ['omar-hassan', 'Omar Hassan', '010245', '+20 122 410 7781', 42, 'Male'],
  ['laila-mostafa', 'Laila Mostafa', '010260', '+20 111 902 3364', 28, 'Female'],
  ['youssef-ali', 'Youssef Ali', '010274', '+20 109 238 5510', 41, 'Male'],
  ['nour-ibrahim', 'Nour Ibrahim', '010281', '+20 128 774 0093', 29, 'Female'],
  ['hassan-farouk', 'Hassan Farouk', '010290', '+20 122 410 7781', 56, 'Male'],
  ['salma-tarek', 'Salma Tarek', '010302', '+20 109 238 5510', 23, 'Female'],
  ['kareem-said', 'Kareem Said', '010311'], ['mai-gamal', 'Mai Gamal', '010312'],
  ['aya-mounir', 'Aya Mounir', '010313'], ['dina-hamed', 'Dina Hamed', '010314'],
  ['tamer-ali', 'Tamer Ali', '010315'], ['rania-fathy', 'Rania Fathy', '010316'],
  ['sherif-nabil', 'Sherif Nabil', '010317'], ['mahmoud-adel', 'Mahmoud Adel', '010318'],
  ['heba-sami', 'Heba Sami', '010319'], ['kamal-ezz', 'Kamal Ezz', '010320'],
  ['mariam-khaled', 'Mariam Khaled', '010321'], ['mona-samir', 'Mona Samir', '010377', '+20 111 482 9930'],
  ['monir-fathy', 'Monir Fathy', '010412', '+20 122 008 6612'],
].map(([id, name, mrn, phone = '', age = null, gender = '']) => ({ id, name, mrn: `MRN-${mrn}`, phone, age, gender }))

const rows = [
  ['ahmed-samy','hany','08:30','noshow'], ['mona-adel','karim','09:00','completed'],
  ['omar-hassan','sara','09:30','completed','Consultation'], ['laila-mostafa','karim','10:00','confirmed','Follow-up','Online'],
  ['youssef-ali','hany','10:30','pending','Examination','Online'], ['nour-ibrahim','sara','11:00','confirmed'],
  ['hassan-farouk','hany','11:20','reschedule','Consultation'], ['salma-tarek','karim','12:00','cancelled','Follow-up'],
  ['kareem-said','karim','10:40','confirmed'], ['mai-gamal','karim','11:40','confirmed'],
  ['aya-mounir','karim','12:20','confirmed'], ['dina-hamed','karim','13:00','pending','Consultation','Online'],
  ['tamer-ali','karim','14:00','confirmed'], ['rania-fathy','sara','11:40','confirmed','Follow-up'],
  ['sherif-nabil','sara','12:20','confirmed'], ['mahmoud-adel','sara','14:00','pending','Examination','Online'],
  ['heba-sami','sara','15:20','confirmed','Follow-up'], ['kamal-ezz','hany','11:20','confirmed'],
  ['mariam-khaled','hany','13:20','reschedule'], ['mona-samir','karim','15:00','confirmed'],
  ['monir-fathy','sara','16:00','confirmed'], ['mona-adel','karim','16:20','cancelled'],
  ['omar-hassan','sara','08:00','completed','Consultation'], ['salma-tarek','karim','08:20','completed','Follow-up'],
]
export const initialAppointments = rows.map(([patientId, doctorId, time, status, visitType = 'Examination', source = 'Reception'], index) => ({
  id: `apt-${index + 1}`, patientId, doctorId, date: referenceDate, time, status, visitType, source,
  duration: visitType === 'Consultation' ? 30 : 20, payer: patientId === 'hassan-farouk' ? 'MetLife' : patientId === 'omar-hassan' ? 'AXA Egypt' : 'Self-pay',
  service: 'None', notes: patientId === 'nour-ibrahim' ? 'Prefers morning slots.' : patientId === 'hassan-farouk' ? 'Bring previous lab results.' : '',
  visit: status === 'completed' ? 'Completed' : patientId === 'laila-mostafa' ? 'In progress' : null,
  history: [{ title: statusLabels[status][0], at: status === 'pending' ? 'Dec 14, 21:40' : 'Dec 12, 14:02', actor: source === 'Online' ? 'Online booking' : 'Rana Adel', reason: status === 'reschedule' ? 'Doctor annual leave 13:00–16:00 overlaps this appointment.' : source === 'Online' ? 'Requested from the public Clinic site' : 'Booked at reception' }],
  messages: status === 'pending' || status === 'noshow' ? [] : [{ title: 'Booking confirmed', channel: 'SMS', status: 'Sent', text: `Your appointment is confirmed for Tue, Dec 15 at ${time}.`, at: 'Dec 12, 14:02' }, { title: status === 'cancelled' ? 'Cancellation' : 'Reminder', channel: 'SMS', status: 'Sent', text: status === 'cancelled' ? 'Your appointment was cancelled. Call us to book a new time.' : `Reminder: your appointment is tomorrow at ${time}.`, at: 'Dec 14, 11:00' }],
}))
export function initials(name) { return name.split(' ').slice(0, 2).map(part => part[0]).join('').toUpperCase() }
export function isValidDate(date) { return typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(`${date}T12:00:00Z`)) && new Date(`${date}T12:00:00Z`).toISOString().slice(0,10) === date }
export function dateLabel(date, arabic = false, options = {}) { return isValidDate(date) ? new Intl.DateTimeFormat(arabic ? 'ar-EG' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric', ...options }).format(new Date(`${date}T12:00:00`)) : '—' }
export function addDays(date, days) { const value = new Date(`${date}T12:00:00Z`); value.setUTCDate(value.getUTCDate() + days); return value.toISOString().slice(0, 10) }
export function minutes(time) { const [hours, mins] = time.split(':').map(Number); return hours * 60 + mins }
export function timeLabel(value) { return `${String(Math.floor(value / 60)).padStart(2,'0')}:${String(value % 60).padStart(2,'0')}` }
export function endTime(appointment) { return timeLabel(minutes(appointment.time) + appointment.duration) }
export function branchClosed(date) { return new Date(`${date}T12:00:00`).getDay() === 5 }
export function isSlotAvailable(appointments, doctorId, date, time, duration = 20, excludeId) {
  if (!isValidDate(date) || branchClosed(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time) || !doctors.some(doctor => doctor.id === doctorId)) return false
  const start = minutes(time)
  const end = start + duration
  if (duration <= 0 || start < (doctorId === 'hany' ? 600 : 540) || end > (doctorId === 'karim' ? 900 : doctorId === 'hany' ? 960 : 1020)) return false
  if (doctorId === 'sara' && start < 840 && end > 780) return false
  if (doctorId === 'hany' && date === referenceDate && start < 960 && end > 780) return false
  return !appointments.some(item => item.id !== excludeId && item.doctorId === doctorId && item.date === date && !['cancelled','noshow','reschedule'].includes(item.status) && start < minutes(item.time) + item.duration && end > minutes(item.time))
}
export function freeSlots(appointments, doctorId, date, duration = 20, excludeId) {
  return Array.from({ length: 24 }, (_, index) => timeLabel(540 + index * 20)).filter(time => isSlotAvailable(appointments, doctorId, date, time, duration, excludeId))
}
