import {archivedPatient} from '../constants/bookingOptions'
import InsuranceFields from './InsuranceFields'
import PermissionGuard from '../../auth/components/PermissionGuard'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import { useNavigate, useOutletContext } from 'react-router-dom'
import ClinicAvatar from '../../../shared/components/ClinicAvatar'
import { doctors, initials, dateLabel } from '../constants/appointments'
import useNewAppointmentForm from '../hooks/useNewAppointmentForm'
import AppointmentAlert from './AppointmentAlert'
import AppointmentField from './AppointmentField'
import AppointmentFormField from './AppointmentFormField'
import AppointmentIcon from './AppointmentIcon'
import AppointmentModal from './AppointmentModal'

export default function NewAppointmentDialog({ register = false }) {
  const { arabic, date } = useOutletContext()
  const navigate = useNavigate()
  const t = (en, ar) => arabic ? ar : en
  const { patientArchived,examinations,previousVisits,treatmentPlans,form, submit, listId, query, setQuery, suggestions, setSuggestions, values, setField, duration, slots, results, close, error, busy } = useNewAppointmentForm({ register, date })
  const { patientId, doctorId, branch, bookingDate, visitType, service, time, payer, insuranceApproval } = values
  const setPatientId = value => setField('patientId', value)
  const setDoctorId = value => setField('doctorId', value)
  const setBranch = value => setField('branch', value)
  const setBookingDate = value => setField('bookingDate', value)
  const setVisitType = value => setField('visitType', value)
  const setService = value => setField('service', value)
  const setTime = value => setField('time', value)
  return <AppointmentModal drawer title={t('New appointment','موعد جديد')} subtitle={t('Book a patient with a doctor. The patient gets a confirmation message.','احجز موعدًا للمريض مع الطبيب مع إرسال تأكيد للموعد.')} onClose={close} onSubmit={submit} actionLabel={t('Book appointment','حجز الموعد')} arabic={arabic} error={error} busy={busy} actionDisabled={patientArchived||(payer==='Insurance'&&insuranceApproval==='Rejected')}>
    <fieldset><legend>{t('Patient','المريض')}</legend>
      {register ? <><button className="appointment-register-selection" type="button" onClick={() => navigate('/clinic/appointments/new')}><AppointmentIcon name="userPlus" />{t('Register new patient','تسجيل مريض جديد')}<AppointmentIcon name="close" /></button><AppointmentAlert icon="userPlus" title={t('New patient record','ملف مريض جديد')}>{t("Saved with this form. You can add documents and a photo later from the patient's profile.",'يُحفظ مع هذا النموذج. يمكن إضافة المستندات والصورة من ملف المريض لاحقًا.')}</AppointmentAlert><div className="appointment-form-grid">
        <AppointmentFormField control={form.control} label={t('Full name','الاسم بالكامل')} name="fullName" required autoComplete="name" placeholder="Mona Saeed" />
        <AppointmentFormField control={form.control} label="MRN" name="mrn" required hint={t('Filled in for you. Change it if your clinic uses its own numbers.','يمكنك تعديله إذا كانت العيادة تستخدم نظام ترقيم خاصًا.')} />
        <AppointmentFormField control={form.control} label={t('Phone','الهاتف')} name="phone" type="tel" required pattern="[+0-9 ()-]{8,20}" autoComplete="tel" placeholder="+20 100 731 2245" hint={t('Used for appointment messages.','يُستخدم لرسائل المواعيد.')} />
        <AppointmentFormField control={form.control} label={t('National ID','الرقم القومي')} name="nationalId" inputMode="numeric" pattern="[0-9]{14}" placeholder="29103220104578" />
        <AppointmentFormField control={form.control} label={t('Gender','النوع')} name="gender" options={['Female','Male']} />
        <AppointmentFormField control={form.control} label={t('Date of birth','تاريخ الميلاد')} name="birthDate" type="date" max={bookingDate} />
      </div></> : <div className="appointment-patient-search"><label htmlFor={listId}>{t('Patient','المريض')}</label><div className="appointment-search"><AppointmentIcon name="search" /><input id={listId} role="combobox" aria-expanded={suggestions} aria-controls={`${listId}-results`} aria-autocomplete="list" value={query} onFocus={() => setSuggestions(true)} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setSuggestions(false) } }} onChange={event => { setQuery(event.target.value); setPatientId(''); setSuggestions(true) }} /></div><small>{t('Search by name, MRN, phone or national ID','ابحث بالاسم أو رقم المريض أو الهاتف أو الرقم القومي')}</small>
        {suggestions && <div className="appointment-patient-results" id={`${listId}-results`} role="listbox">{results.map((patient,index) => <button key={patient.id} type="button" role="option" aria-selected={patientId === patient.id} className={index === 0 ? 'is-highlighted' : ''} onClick={() => { setPatientId(patient.id); setQuery(patient.name); setSuggestions(false) }}><ClinicAvatar size="small" initials={initials(patient.name)} /><span><strong>{patient.name}{archivedPatient(patient)&&<span className="appointment-archived-label">{t('Archived','مؤرشف')}</span>}</strong><small>{patient.mrn} · {patient.phone}</small></span></button>)}{!results.length && <p>{t('No matching patients','لا يوجد مرضى مطابقون')}</p>}<PermissionGuard permission={PERMISSIONS.patientsCreate}><button className="appointment-register-option" type="button" onClick={() => navigate('/clinic/appointments/register')}><AppointmentIcon name="userPlus" /><span><strong>{t('Register new patient','تسجيل مريض جديد')}</strong><small>{t('Not in the list? Add them here','غير موجود في القائمة؟ أضفه هنا')}</small></span></button></PermissionGuard></div>}
      </div>}
    </fieldset>
    {patientArchived&&<AppointmentAlert tone="critical" title={t('This patient is archived.','هذا المريض مؤرشف.')}>{t('Reactivate the patient before booking.','أعد تفعيل المريض قبل الحجز.')}</AppointmentAlert>}
    <fieldset><legend>{t('Doctor and visit','الطبيب والزيارة')}</legend><div className="appointment-form-grid">
      <AppointmentField label={t('Branch','الفرع')} value={branch} options={['Downtown','Northgate']} onChange={event => { const value=event.target.value; setBranch(value); setDoctorId(doctors.find(doctor => doctor.branch === value).id); setTime('') }} />
      <AppointmentField label={t('Doctor','الطبيب')} value={doctorId} options={doctors.filter(doctor => doctor.branch === branch).map(doctor => ({value:doctor.id,label:`${doctor.name} · ${doctor.specialty}`}))} onChange={event => { setDoctorId(event.target.value); setTime('') }} />
      <AppointmentField label={t('Visit type','نوع الزيارة')} value={visitType} options={['Examination','Consultation','Follow-up']} onChange={event => { setVisitType(event.target.value); setTime('') }} hint={t('Only enabled visit types.','أنواع الزيارات المفعّلة فقط.')} />
      <AppointmentField label={t('Requested service','الخدمة المطلوبة')} value={service} options={['None','ECG']} onChange={event => { setService(event.target.value); setTime('') }} hint={t('When chosen, its duration sets the slot length.','مدة الخدمة تحدد طول الفترة الزمنية.')} />
    </div></fieldset>
    {(visitType==='Consultation'||visitType==='Follow-up')&&<div className="appointment-form-grid appointment-source-fields">
      <AppointmentFormField control={form.control} name={visitType==='Consultation'?'sourceExaminationId':'sourceVisitId'} required
        label={t(visitType==='Consultation'?'Source examination':'Source visit',visitType==='Consultation'?'الكشف السابق':'الزيارة السابقة')}
        options={[{value:'',label:t(visitType==='Consultation'?'Choose the examination…':'Choose the visit…',visitType==='Consultation'?'اختر الكشف…':'اختر الزيارة…')},...(visitType==='Consultation'?examinations:previousVisits).map(visit=>({value:visit.id,label:dateLabel(visit.endedAt.slice(0,10),arabic)+' · '+(doctors.find(doctor=>doctor.id===visit.doctorId)?.name??'')+' · '+visit.visitType}))]}
        hint={t(visitType==='Consultation'?'A completed examination for this patient.':'A completed visit for this patient.',visitType==='Consultation'?'كشف مكتمل لهذا المريض.':'زيارة مكتملة لهذا المريض.')}/>
      {visitType==='Follow-up'&&<AppointmentFormField control={form.control} name="treatmentPlanId" label={t('Treatment plan','خطة العلاج')} options={[{value:'',label:t('Not linked','غير مرتبطة')},...treatmentPlans.map(plan=>({value:plan.id,label:plan.name||plan.title||plan.text||plan.id}))]} hint={t('Only active plans of this patient.','خطط العلاج النشطة لهذا المريض فقط.')}/>}
      {!(visitType==='Consultation'?examinations:previousVisits).length&&<p className="appointment-form-error">{t(visitType==='Consultation'?'No valid examination for this patient. Book an examination first.':'No completed visit available for this patient.',visitType==='Consultation'?'لا يوجد كشف صالح لهذا المريض. احجز كشفًا أولًا.':'لا توجد زيارة مكتملة لهذا المريض.')}</p>}
    </div>}
    <fieldset><legend>{t('Date and time','التاريخ والوقت')}</legend><div className="appointment-form-grid"><AppointmentField label={t('Date','التاريخ')} type="date" required value={bookingDate} onChange={event => { setBookingDate(event.target.value); setTime('') }} /><AppointmentField label={t(`Start time (${duration} min slots)`,`وقت البداية (فترات ${duration} دقيقة)`)} required value={time} options={[{value:'',label:t('Choose a free slot…','اختر وقتًا متاحًا…')},...slots.map(slot => ({value:slot,label:slot}))]} onChange={event => setTime(event.target.value)} hint={!slots.length ? t('No free slots on this day.','لا توجد أوقات متاحة في هذا اليوم.') : undefined} /></div></fieldset>
    <fieldset className="appointment-payment-section"><legend>{t('Payment and notes','الدفع والملاحظات')}</legend>
      <AppointmentField label={t('Payer','جهة الدفع')} value={payer} options={['Self-pay','Insurance']} onChange={event=>setField('payer',event.target.value)}/>
      {payer==='Insurance'&&<InsuranceFields form={form} approval={insuranceApproval} arabic={arabic} onSelfPay={()=>setField('payer','Self-pay')}/>}
      <AppointmentFormField control={form.control} label={t('Notes','ملاحظات')} name="notes" placeholder={t('Optional','اختياري')}/>
    </fieldset>
  </AppointmentModal>
}
