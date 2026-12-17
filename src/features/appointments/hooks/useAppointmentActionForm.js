import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { addDays, doctors, freeSlots } from '../constants/appointments'
import { createAppointmentActionSchema } from '../schema/appointmentSchema'
import useAppointments from './useAppointments'
import useAppointmentMutations from './useAppointmentMutations'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function useAppointmentActionForm({ action, appointment, patient, onClose, arabic }) {
  const { appointments } = useAppointments()
  const t = (en, ar) => arabic ? ar : en
  const schema = createAppointmentActionSchema(action)
  const form = useForm({ resolver: zodResolver(schema), defaultValues: {
    date: addDays(appointment.date, 1), time: '', reason: '', channel: 'WhatsApp',
    message: `Hello ${patient.name.split(' ')[0]}, ${doctors.find(doctor => doctor.id === appointment.doctorId).name} is running about 30 minutes late today. Sorry for the wait. Al Noor Medical Group`,
  } })
  const values = useWatch({ control: form.control })
  const { actionMutation } = useAppointmentMutations({ setError: form.setError, onSuccess: onClose })
  const titles = { cancel: t('Cancel this appointment?', 'إلغاء هذا الموعد؟'), reschedule: t('Reschedule appointment', 'إعادة جدولة الموعد'), noshow: t('Mark as no-show?', 'تسجيل عدم الحضور؟'), reject: t('Reject this request?', 'رفض هذا الطلب؟'), approve: t('Approve this request?', 'الموافقة على هذا الطلب؟'), message: t('Send message to patient', 'إرسال رسالة للمريض') }
  const labels = { cancel: t('Cancel appointment', 'إلغاء الموعد'), reschedule: t('Reschedule', 'إعادة الجدولة'), noshow: t('Mark no-show', 'تسجيل عدم الحضور'), reject: t('Reject request', 'رفض الطلب'), approve: t('Approve', 'موافقة'), message: t('Send now', 'إرسال الآن') }
  return {
    form, ...values, titles, labels, slots: freeSlots(appointments, appointment.doctorId, values.date, appointment.duration, appointment.id),
    setDate: value => { form.setValue('date', value); form.setValue('time', '') },
    setTime: value => form.setValue('time', value), setMessage: value => form.setValue('message', value), setChannel: value => form.setValue('channel', value),
    error: Object.values(form.formState.errors)[0]?.message ?? (actionMutation.isError ? getErrorMessage(actionMutation.error) : ''),
    busy: actionMutation.isPending,
    submit: form.handleSubmit(data => { if (!actionMutation.isPending) actionMutation.mutate({ id: appointment.id, action, values: data }) }),
  }
}
