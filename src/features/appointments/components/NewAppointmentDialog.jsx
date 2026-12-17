import { useId, useState } from 'react'
import { useLocation, useNavigate, useOutletContext } from 'react-router-dom'
import ClinicAvatar from '../../../shared/components/ClinicAvatar'
import { doctors, freeSlots, initials } from '../constants/appointments'
import useAppointments from '../hooks/useAppointments'
import AppointmentAlert from './AppointmentAlert'
import AppointmentField from './AppointmentField'
import AppointmentIcon from './AppointmentIcon'
import AppointmentModal from './AppointmentModal'

export default function NewAppointmentDialog({ register = false }) {
  const { arabic, date } = useOutletContext()
  const { appointments, patients, bookAppointment } = useAppointments()
  const navigate = useNavigate()
  const location = useLocation()
  const t = (en,ar) => arabic ? ar : en
  const listId = useId()
  const [query,setQuery] = useState('mon')
  const [patientId,setPatientId] = useState('')
  const [suggestions,setSuggestions] = useState(true)
  const [doctorId,setDoctorId] = useState(doctors.find(doctor=>doctor.id===location.state?.doctorId)?.id??'karim')
  const [branch,setBranch] = useState(doctors.find(doctor=>doctor.id===location.state?.doctorId)?.branch??'Downtown')
  const [bookingDate,setBookingDate] = useState(location.state?.date ?? date)
  const [visitType,setVisitType] = useState('Examination')
  const [service,setService] = useState('None')
  const [time,setTime] = useState('')
  const [error,setError] = useState('')
  const duration = service === 'ECG' ? 30 : visitType === 'Consultation' ? 30 : 20
  const slots = freeSlots(appointments,doctorId,bookingDate,duration)
  const results = patients.filter(patient => `${patient.name} ${patient.mrn} ${patient.phone} ${patient.nationalId ?? ''}`.toLowerCase().includes(query.toLowerCase())).slice(0,5)
  const generatedMrn = `MRN-${String(Math.max(...patients.map(patient => Number(patient.mrn.replace('MRN-','')) || 0)) + 1).padStart(6,'0')}`
  const close = () => navigate('/clinic/appointments')
  function submit(event) {
    event.preventDefault()
    if (!register && !patientId) return setError(t('Choose a patient first.','اختر مريضًا أولًا.'))
    if (!slots.includes(time)) return setError(t('Choose an available time slot.','اختر وقتًا متاحًا.'))
    const input = new FormData(event.currentTarget)
    const newPatient = register ? { id: crypto.randomUUID(), name: input.get('fullName').trim(), mrn: input.get('mrn').trim(), phone: input.get('phone').trim(), nationalId: input.get('nationalId').trim(), gender: input.get('gender'), birthDate: input.get('birthDate'), age: input.get('birthDate') ? Math.floor((new Date(`${bookingDate}T12:00:00`) - new Date(`${input.get('birthDate')}T12:00:00`)) / 31557600000) : null } : null
    if (newPatient && (!newPatient.name || patients.some(patient => patient.mrn.toLowerCase() === newPatient.mrn.toLowerCase()))) return setError(t('Enter a name and a unique MRN.','أدخل اسمًا ورقم مريض غير مستخدم.'))
    const id = crypto.randomUUID()
    bookAppointment({ id, patientId: newPatient?.id ?? patientId, doctorId, date: bookingDate, time, duration, visitType, source: 'Reception', payer: input.get('payer'), service, notes: input.get('notes').trim(), status: 'confirmed', visit: null, history: [{ title: 'Confirmed', at: 'Just now', actor: 'Clinic Admin', reason: 'Booked at reception' }], messages: [{ title: 'Booking confirmed', channel: 'SMS', status: 'Queued', text: `Your appointment is confirmed for ${bookingDate} at ${time}.`, at: 'Just now' }] },newPatient)
    navigate(`/clinic/appointments/${id}`)
  }
  return <AppointmentModal drawer title={t('New appointment','موعد جديد')} subtitle={t('Book a patient with a doctor. The patient gets a confirmation message.','احجز موعدًا للمريض مع الطبيب مع إرسال تأكيد للموعد.')} onClose={close} onSubmit={submit} actionLabel={t('Book appointment','حجز الموعد')} arabic={arabic} error={error}>
    <fieldset><legend>{t('Patient','المريض')}</legend>
      {register ? <><button className="appointment-register-selection" type="button" onClick={() => navigate('/clinic/appointments/new')}><AppointmentIcon name="userPlus" />{t('Register new patient','تسجيل مريض جديد')}<AppointmentIcon name="close" /></button><AppointmentAlert icon="userPlus" title={t('New patient record','ملف مريض جديد')}>{t("Saved with this form. You can add documents and a photo later from the patient's profile.",'يُحفظ مع هذا النموذج. يمكن إضافة المستندات والصورة من ملف المريض لاحقًا.')}</AppointmentAlert><div className="appointment-form-grid">
        <AppointmentField label={t('Full name','الاسم بالكامل')} name="fullName" required autoComplete="name" placeholder="Mona Saeed" />
        <AppointmentField label="MRN" name="mrn" required defaultValue={generatedMrn} hint={t('Filled in for you. Change it if your clinic uses its own numbers.','يمكنك تعديله إذا كانت العيادة تستخدم نظام ترقيم خاصًا.')} />
        <AppointmentField label={t('Phone','الهاتف')} name="phone" type="tel" required pattern="[+0-9 ()-]{8,20}" autoComplete="tel" placeholder="+20 100 731 2245" hint={t('Used for appointment messages.','يُستخدم لرسائل المواعيد.')} />
        <AppointmentField label={t('National ID','الرقم القومي')} name="nationalId" inputMode="numeric" pattern="[0-9]{14}" placeholder="29103220104578" />
        <AppointmentField label={t('Gender','النوع')} name="gender" options={['Female','Male']} />
        <AppointmentField label={t('Date of birth','تاريخ الميلاد')} name="birthDate" type="date" max={bookingDate} />
      </div></> : <div className="appointment-patient-search"><label htmlFor={listId}>{t('Patient','المريض')}</label><div className="appointment-search"><AppointmentIcon name="search" /><input id={listId} role="combobox" aria-expanded={suggestions} aria-controls={`${listId}-results`} aria-autocomplete="list" value={query} onFocus={() => setSuggestions(true)} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setSuggestions(false) } }} onChange={event => { setQuery(event.target.value); setPatientId(''); setSuggestions(true) }} /></div><small>{t('Search by name, MRN, phone or national ID','ابحث بالاسم أو رقم المريض أو الهاتف أو الرقم القومي')}</small>
        {suggestions && <div className="appointment-patient-results" id={`${listId}-results`} role="listbox">{results.map((patient,index) => <button key={patient.id} type="button" role="option" aria-selected={patientId === patient.id} className={index === 0 ? 'is-highlighted' : ''} onClick={() => { setPatientId(patient.id); setQuery(patient.name); setSuggestions(false) }}><ClinicAvatar size="small" initials={initials(patient.name)} /><span><strong>{patient.name}</strong><small>{patient.mrn} · {patient.phone}</small></span></button>)}{!results.length && <p>{t('No matching patients','لا يوجد مرضى مطابقون')}</p>}<button className="appointment-register-option" type="button" onClick={() => navigate('/clinic/appointments/register')}><AppointmentIcon name="userPlus" /><span><strong>{t('Register new patient','تسجيل مريض جديد')}</strong><small>{t('Not in the list? Add them here','غير موجود في القائمة؟ أضفه هنا')}</small></span></button></div>}
      </div>}
    </fieldset>
    <fieldset><legend>{t('Doctor and visit','الطبيب والزيارة')}</legend><div className="appointment-form-grid">
      <AppointmentField label={t('Branch','الفرع')} value={branch} options={['Downtown','Northgate']} onChange={event => { const value=event.target.value; setBranch(value); setDoctorId(doctors.find(doctor => doctor.branch === value).id); setTime('') }} />
      <AppointmentField label={t('Doctor','الطبيب')} value={doctorId} options={doctors.filter(doctor => doctor.branch === branch).map(doctor => ({value:doctor.id,label:`${doctor.name} · ${doctor.specialty}`}))} onChange={event => { setDoctorId(event.target.value); setTime('') }} />
      <AppointmentField label={t('Visit type','نوع الزيارة')} value={visitType} options={['Examination','Consultation','Follow-up']} onChange={event => { setVisitType(event.target.value); setTime('') }} hint={t('Only enabled visit types.','أنواع الزيارات المفعّلة فقط.')} />
      <AppointmentField label={t('Requested service','الخدمة المطلوبة')} value={service} options={['None','ECG']} onChange={event => { setService(event.target.value); setTime('') }} hint={t('When chosen, its duration sets the slot length.','مدة الخدمة تحدد طول الفترة الزمنية.')} />
    </div></fieldset>
    <fieldset><legend>{t('Date and time','التاريخ والوقت')}</legend><div className="appointment-form-grid"><AppointmentField label={t('Date','التاريخ')} type="date" required value={bookingDate} onChange={event => { setBookingDate(event.target.value); setTime('') }} /><AppointmentField label={t(`Start time (${duration} min slots)`,`وقت البداية (فترات ${duration} دقيقة)`)} required value={time} options={[{value:'',label:t('Choose a free slot…','اختر وقتًا متاحًا…')},...slots.map(slot => ({value:slot,label:slot}))]} onChange={event => setTime(event.target.value)} hint={!slots.length ? t('No free slots on this day.','لا توجد أوقات متاحة في هذا اليوم.') : undefined} /></div></fieldset>
    <fieldset><legend>{t('Payment and notes','الدفع والملاحظات')}</legend><div className="appointment-form-grid"><AppointmentField label={t('Payer','جهة الدفع')} name="payer" options={['Self-pay','AXA Egypt','MetLife']} /><AppointmentField label={t('Notes','ملاحظات')} name="notes" placeholder={t('Optional','اختياري')} /></div></fieldset>
  </AppointmentModal>
}
