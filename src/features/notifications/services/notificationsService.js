import {readEncounterRecords} from '../../../shared/services/encounterRepository'
import {getSessionSnapshot,requirePermission} from '../../auth/utils/authSession'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {doctors} from '../../appointments/constants/appointments'
import {insuranceDetails} from '../../appointments/constants/bookingOptions'
import AppError from '../../../shared/utils/AppError'

export const notificationKey=['internal-notifications']
export const notificationTypes={online:['New online booking','حجز إلكتروني جديد'],payment:['Payment received','دفعة مستلمة'],insurance:['Insurance approval pending','موافقة تأمين معلقة'],cancelled:['Appointment cancelled','موعد ملغى'],rescheduled:['Appointment rescheduled','موعد يحتاج إعادة جدولة'],failed:['Message failed','فشل إرسال رسالة'],unavailable:['Doctor unavailable','الطبيب غير متاح']}
function authorize(){const denied=requirePermission(PERMISSIONS.notificationsRead);if(denied)throw new AppError(denied);return getSessionSnapshot().user}
function key(){const user=authorize();return 'clinic-notifications-read-v1:'+user.clinicId+':'+user.id}
function receipts(){try{return JSON.parse(localStorage.getItem(key())??'{}')}catch{throw new AppError('storage')}}
export async function getNotifications(){const user=authorize(),records=readEncounterRecords(),read=receipts(),rows=[]
  const add=(id,type,title,titleAr,href,at,branch,permission)=>{if(permission&&!user.permissions.includes(permission))return;rows.push({id,type,title,titleAr,href,at,branch,readAt:read[id]??null})}
  for(const appointment of records.appointments){
    const patient=records.patients.find(patient=>patient.id===appointment.patientId),doctor=doctors.find(doctor=>doctor.id===appointment.doctorId),branch=appointment.branch??doctor?.branch
    const at=appointment.history.at(-1)?.at,stamp=/^\d{4}-/.test(at??'')?at:appointment.date+'T'+appointment.time+':00',href='/clinic/appointments/'+appointment.id
    if(appointment.status==='pending'&&appointment.source==='Online')add('online:'+appointment.id,'online',`${patient.name} booked online for ${appointment.date} at ${appointment.time}`,`حجز ${patient.name} إلكترونيًا يوم ${appointment.date} الساعة ${appointment.time}`,href,stamp,branch,PERMISSIONS.appointmentsRead)
    if(appointment.status==='reschedule')add('reschedule:'+appointment.id+':'+stamp,'rescheduled',`${patient.name} needs a new time for ${appointment.date} at ${appointment.time}`,`يحتاج ${patient.name} إلى موعد جديد بدل ${appointment.date} الساعة ${appointment.time}`,href,stamp,branch,PERMISSIONS.appointmentsRead)
    if(appointment.status==='cancelled')add('cancelled:'+appointment.id+':'+stamp,'cancelled',`${patient.name} cancelled their appointment on ${appointment.date} at ${appointment.time}`,`أُلغي موعد ${patient.name} يوم ${appointment.date} الساعة ${appointment.time}`,href,stamp,branch,PERMISSIONS.appointmentsRead)
    if(insuranceDetails(appointment).insured&&insuranceDetails(appointment).approval==='Pending'&&['confirmed','reschedule'].includes(appointment.status))add('insurance:'+appointment.id,'insurance',`${patient.name} needs insurance approval before ${appointment.date} at ${appointment.time}`,`يحتاج ${patient.name} موافقة التأمين قبل ${appointment.date} الساعة ${appointment.time}`,href,stamp,branch,PERMISSIONS.appointmentsRead)
  }
  const failed=records.appointments.flatMap(item=>item.messages).filter(message=>message.status==='Failed')
  if(failed.length)add('failed:'+failed.length+':'+(failed.at(-1).sentAt??failed.at(-1).at),'failed',`${failed.length} patient messages failed to send`,`فشل إرسال ${failed.length} رسالة للمرضى`,'/clinic/messages',failed.at(-1).sentAt??new Date().toISOString(),null,PERMISSIONS.messagesSend)
  for(const payment of records.payments??[])if(payment.status==='Received'||payment.status==='Completed'){const patient=records.patients.find(patient=>patient.id===payment.patientId);if(patient)add('payment:'+payment.id,'payment',`EGP ${payment.amount} received from ${patient.name}`,`استُلم ${payment.amount} جنيه من ${patient.name}`,'/clinic/patients/'+patient.id+'/billing',payment.createdAt,payment.branch,PERMISSIONS.patientsRead)}
  return rows.sort((a,b)=>b.at.localeCompare(a.at))
}
export async function markNotificationsRead(ids){const storageKey=key();const update=async()=>{const allowed=await getNotifications(),read=receipts(),at=new Date().toISOString();for(const id of ids)if(allowed.some(item=>item.id===id)&&!read[id])read[id]=at;try{localStorage.setItem(storageKey,JSON.stringify(read))}catch{throw new AppError('storage')}return getNotifications()};return navigator.locks?navigator.locks.request(storageKey,update):update()}
