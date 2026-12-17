import { useId, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocation, useNavigate } from 'react-router-dom'
import { doctors, freeSlots } from '../constants/appointments'
import { createBookingSchema } from '../schema/appointmentSchema'
import { appointmentDuration } from '../services/appointmentsService'
import useAppointments from './useAppointments'
import useAppointmentMutations from './useAppointmentMutations'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function useNewAppointmentForm({ register, date }) {
  const { appointments, patients } = useAppointments()
  const navigate = useNavigate()
  const location = useLocation()
  const listId = useId()
  const [query, setQuery] = useState('mon')
  const [suggestions, setSuggestions] = useState(true)
  const schema = createBookingSchema(register)
  const doctor = doctors.find(doctor => doctor.id === location.state?.doctorId) ?? doctors[0]
  const generatedMrn = `MRN-${String(Math.max(0, ...patients.map(patient => Number(patient.mrn.replace('MRN-', '')) || 0)) + 1).padStart(6, '0')}`
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { patientId: '', branch: doctor.branch, doctorId: doctor.id, bookingDate: location.state?.date ?? date, visitType: 'Examination', service: 'None', time: '',
      fullName: '', mrn: generatedMrn, phone: '', nationalId: '', gender: 'Female', birthDate: '', payer: 'Self-pay', notes: '' },
  })
  const values = useWatch({ control: form.control })
  const { bookingMutation } = useAppointmentMutations({ setError: form.setError, onSuccess: item => navigate(`/clinic/appointments/${item.id}`) })
  const duration = appointmentDuration(values.visitType, values.service)
  const slots = freeSlots(appointments, values.doctorId, values.bookingDate, duration)
  const results = patients.filter(patient => `${patient.name} ${patient.mrn} ${patient.phone} ${patient.nationalId ?? ''}`.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
  function setField(name, value) { form.setValue(name, value, { shouldDirty: true, shouldValidate: form.formState.isSubmitted }); if (name !== 'time' && ['doctorId', 'branch', 'bookingDate', 'visitType', 'service'].includes(name)) form.setValue('time', '') }
  const submit = form.handleSubmit(data => { if (!bookingMutation.isPending) bookingMutation.mutate({ values: data, register }) })
  const firstError = Object.values(form.formState.errors)[0]?.message
  return {
    form, submit, listId, query, setQuery, suggestions, setSuggestions, values, setField, duration, slots, results, generatedMrn,
    close: () => { if (!bookingMutation.isPending) navigate('/clinic/appointments') },
    error: firstError ?? (bookingMutation.isError ? getErrorMessage(bookingMutation.error) : ''),
    busy: bookingMutation.isPending,
  }
}
