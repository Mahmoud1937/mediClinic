import { useId, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocation, useNavigate } from 'react-router-dom'
import { doctors, freeSlots } from '../constants/appointments'
import {archivedPatient,sourceVisits,patientTreatmentPlans} from '../constants/bookingOptions'
import { createBookingSchema } from '../schema/appointmentSchema'
import { appointmentDuration } from '../services/appointmentsService'
import useAppointments from './useAppointments'
import useAppointmentMutations from './useAppointmentMutations'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function useNewAppointmentForm({ register, date }) {
  const { appointments, patients, data:records } = useAppointments()
  const navigate = useNavigate()
  const location = useLocation()
  const listId = useId()
  const bookingPatient=patients.find(patient=>patient.id===location.state?.patientId)
  const [query, setQuery] = useState(bookingPatient?.name??'mon')
  const [suggestions, setSuggestions] = useState(!bookingPatient)
  const schema = createBookingSchema(register)
  const doctor = doctors.find(doctor => doctor.id === location.state?.doctorId) ?? doctors.find(doctor=>doctor.branch===location.state?.branch) ?? doctors[0]
  const generatedMrn = `MRN-${String(Math.max(0, ...patients.map(patient => Number(patient.mrn.replace('MRN-', '')) || 0)) + 1).padStart(6, '0')}`
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { patientId: bookingPatient?.id??'', branch: doctor.branch, doctorId: doctor.id, bookingDate: location.state?.date ?? date, visitType: 'Examination', service: 'None', time: '',
      fullName: '', mrn: generatedMrn, phone: '', nationalId: '', gender: 'Female', birthDate: '', payer: 'Self-pay', notes: '', sourceExaminationId:'',sourceVisitId:'',treatmentPlanId:'',insuranceCompany:'',insuranceApproval:'Pending' },
  })
  const values = useWatch({ control: form.control })
  const { bookingMutation } = useAppointmentMutations({ setError: form.setError, onSuccess: item => navigate(`/clinic/appointments/${item.id}`) })
  const duration = appointmentDuration(values.visitType, values.service)
  const slots = freeSlots(appointments, values.doctorId, values.bookingDate, duration)
  const results = patients.filter(patient => `${patient.name} ${patient.mrn} ${patient.phone} ${patient.nationalId ?? ''}`.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
  const selectedPatient=patients.find(patient=>patient.id===values.patientId)
  const examinations=sourceVisits(records??{},values,true),previousVisits=sourceVisits(records??{},values)
  const treatmentPlans=patientTreatmentPlans(records??{},values.patientId)
  function setField(name,value){
    form.setValue(name,value,{shouldDirty:true,shouldValidate:form.formState.isSubmitted})
    if(['doctorId','branch','bookingDate','visitType','service'].includes(name))form.setValue('time','')
    if(['patientId','doctorId','branch','visitType'].includes(name)){
      for(const field of ['sourceExaminationId','sourceVisitId','treatmentPlanId'])form.setValue(field,'')
      form.clearErrors(['sourceExaminationId','sourceVisitId','treatmentPlanId'])
    }
    if(name==='payer'&&value==='Self-pay'){form.setValue('insuranceCompany','');form.setValue('insuranceApproval','Pending');form.clearErrors(['insuranceCompany','insuranceApproval'])}
  }
  const submit = form.handleSubmit(data => { if (!bookingMutation.isPending) bookingMutation.mutate({ values: data, register }) })
  const firstError = Object.values(form.formState.errors)[0]?.message
  return {
    selectedPatient,examinations,previousVisits,treatmentPlans,patientArchived:archivedPatient(selectedPatient),
    form, submit, listId, query, setQuery, suggestions, setSuggestions, values, setField, duration, slots, results, generatedMrn,
    close: () => { if (!bookingMutation.isPending) navigate('/clinic/appointments') },
    error: firstError ?? (bookingMutation.isError ? getErrorMessage(bookingMutation.error) : ''),
    busy: bookingMutation.isPending,
  }
}
