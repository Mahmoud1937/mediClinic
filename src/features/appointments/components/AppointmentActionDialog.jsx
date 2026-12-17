import { useState } from 'react'
import { addDays, dateLabel, doctors, freeSlots, isSlotAvailable } from '../constants/appointments'
import useAppointments from '../hooks/useAppointments'
import AppointmentField from './AppointmentField'
import AppointmentModal from './AppointmentModal'

export default function AppointmentActionDialog({ action, appointment, patient, onClose, arabic }) {
  const { appointments, updateAppointment } = useAppointments()
  const t = (en,ar) => arabic ? ar : en
  const [date,setDate] = useState(addDays(appointment.date,1))
  const [time,setTime] = useState('')
  const [error,setError] = useState('')
  const [message,setMessage] = useState(`Hello ${patient.name.split(' ')[0]}, ${doctors.find(doctor => doctor.id === appointment.doctorId).name} is running about 30 minutes late today. Sorry for the wait. Al Noor Medical Group`)
  const [channel,setChannel] = useState('WhatsApp')
  const slots = freeSlots(appointments,appointment.doctorId,date,appointment.duration,appointment.id)
  const titles = { cancel: t('Cancel this appointment?','إلغاء هذا الموعد؟'), reschedule: t('Reschedule appointment','إعادة جدولة الموعد'), noshow: t('Mark as no-show?','تسجيل عدم الحضور؟'), reject: t('Reject this request?','رفض هذا الطلب؟'), approve: t('Approve this request?','الموافقة على هذا الطلب؟'), message: t('Send message to patient','إرسال رسالة للمريض') }
  const labels = { cancel: t('Cancel appointment','إلغاء الموعد'), reschedule: t('Reschedule','إعادة الجدولة'), noshow: t('Mark no-show','تسجيل عدم الحضور'), reject: t('Reject request','رفض الطلب'), approve: t('Approve','موافقة'), message: t('Send now','إرسال الآن') }
  function submit(event) {
    event.preventDefault()
    const input = new FormData(event.currentTarget)
    if (action === 'approve' && !isSlotAvailable(appointments,appointment.doctorId,appointment.date,appointment.time,appointment.duration,appointment.id)) return setError(t('This slot is no longer available. Reject the request so a new time can be booked.','هذا الوقت لم يعد متاحًا. ارفض الطلب لإتاحة حجز وقت جديد.'))
    if (action === 'reschedule' && !slots.includes(time)) return setError(t('Choose a free slot.','اختر وقتًا متاحًا.'))
    if (action === 'message' && (!message.trim() || !patient.phone)) return setError(t('A message and a patient phone number are required.','يلزم نص الرسالة ورقم هاتف للمريض.'))
    const reason = input.get('reason')?.trim() ?? ''
    if (action === 'reject' && !reason) return setError(t('Give a reason for the patient record.','أدخل سببًا لتسجيله بملف المريض.'))
    if (action === 'message') {
      updateAppointment(appointment.id,{ messages: [...appointment.messages,{ title: 'Message from staff', channel, status: 'Queued', text: message.trim(), at: 'Just now' }] })
    } else {
      const status = { cancel: 'cancelled', reject: 'cancelled', approve: 'confirmed', reschedule: 'confirmed', noshow: 'noshow' }[action]
      const updates = { status, history: [...appointment.history,{ title: `${appointment.status} → ${status}`, at: 'Just now', actor: 'Clinic Admin', reason: reason || titles[action] }] }
      if (action === 'reschedule') { updates.date = date; updates.time = time }
      if (['approve','cancel','reject','reschedule'].includes(action)) updates.messages = [...appointment.messages.map(item => item.status === 'Queued' && ['cancel','reject'].includes(action) ? {...item,status:'Cancelled'} : item),{ title: labels[action], channel: 'SMS', status: 'Queued', text: action === 'reschedule' ? `Your appointment was rescheduled to ${date} at ${time}.` : action === 'approve' ? 'Your appointment has been confirmed.' : 'Your appointment has been cancelled.', at: 'Just now' }]
      updateAppointment(appointment.id,updates)
    }
    onClose()
  }
  return <AppointmentModal title={titles[action]} subtitle={`${patient.name} · ${dateLabel(appointment.date,arabic)} ${appointment.time} · ${doctors.find(doctor => doctor.id === appointment.doctorId).name}`} onClose={onClose} onSubmit={submit} actionLabel={labels[action]} danger={['cancel','reject','noshow'].includes(action)} arabic={arabic} error={error} actionDisabled={action === 'message' && !patient.phone}>
    {action === 'reschedule' ? <><div className="appointment-form-grid"><AppointmentField label={t('New date','التاريخ الجديد')} type="date" required value={date} onChange={event => { setDate(event.target.value); setTime('') }} /><AppointmentField label={t(`New start time (${appointment.duration} min)`,`وقت البداية الجديد (${appointment.duration} دقيقة)`)} required value={time} options={[{value:'',label:t('Choose a free slot…','اختر وقتًا متاحًا…')},...slots.map(slot => ({value:slot,label:slot}))]} onChange={event => setTime(event.target.value)} /></div><p className="appointment-muted">{t('Free slots on ','الأوقات المتاحة في ')}{dateLabel(date,arabic)}</p><div className="appointment-slot-options">{slots.map(slot => <button key={slot} type="button" className={`clinic-button${time === slot ? ' is-selected' : ''}`} onClick={() => setTime(slot)} aria-pressed={time === slot}>{slot}</button>)}{!slots.length && <p>{t('No available slots on this day.','لا توجد أوقات متاحة في هذا اليوم.')}</p>}</div><AppointmentField label={t('Reason','السبب')} name="reason" placeholder={t('Patient asked for the next day.','طلب المريض اليوم التالي.')} /></> : action === 'message' ? <><div className="appointment-form-grid"><AppointmentField label={t('Channel','القناة')} value={channel} onChange={event => setChannel(event.target.value)} options={['WhatsApp','SMS']} hint={patient.phone ? `${t('Goes to ','إلى ')}${patient.phone}` : t('No phone recorded.','لا يوجد رقم هاتف.')} /><AppointmentField label={t('Start from','قالب الرسالة')} options={['Doctor running late','Appointment reminder','Custom message']} onChange={event => setMessage(event.target.value === 'Custom message' ? '' : event.target.value === 'Appointment reminder' ? `Reminder: your appointment is on ${appointment.date} at ${appointment.time}.` : `Hello ${patient.name.split(' ')[0]}, the doctor is running about 30 minutes late today. Sorry for the wait. Al Noor Medical Group`)} /></div><label className="appointment-field"><span>{t('Message','الرسالة')}</span><textarea value={message} onChange={event => setMessage(event.target.value)} maxLength={500} required rows={4} /><small>{t('Up to 500 characters. The patient sees it exactly as written.','حتى 500 حرف. تظهر الرسالة للمريض كما كُتبت.')}<span className="appointment-character-count">{message.length} / 500</span></small></label></> : <>
      <p className="appointment-muted">{action === 'approve' ? t('The appointment becomes Confirmed and a confirmation message is queued.','يصبح الموعد مؤكدًا وتُضاف رسالة تأكيد إلى قائمة الإرسال.') : action === 'noshow' ? t('No visit is created. You can book a new appointment later.','لا يتم إنشاء زيارة. يمكنك حجز موعد جديد لاحقًا.') : action === 'reject' ? t('Rejected requests become Cancelled and the patient is told.','تصبح الطلبات المرفوضة ملغاة ويُخطر المريض.') : t('Pending reminders are cancelled and the patient is told. No visit is created.','تُلغى التذكيرات المعلقة ويُخطر المريض، ولا تُنشأ زيارة.')}</p>
      {['cancel','reject'].includes(action) && <AppointmentField label={t('Reason','السبب')} name="reason" required={action === 'reject'} placeholder={t('Optional','اختياري')} />}
    </>}
  </AppointmentModal>
}
