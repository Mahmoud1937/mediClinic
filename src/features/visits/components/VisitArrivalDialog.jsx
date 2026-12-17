import {useEffect,useState} from 'react'
import {useForm,useWatch} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import {doctors} from '../../appointments/constants/appointments'
import {createWalkInSchema,createCheckInSchema} from '../schema/visitSchema'
import {createWalkIn,checkInAppointment} from '../services/visitsService'
import useVisitMutation from '../hooks/useVisitMutation'
import {elapsedMinutes,queueNow} from '../constants/visits'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import VisitIcon from './VisitIcon'

export default function VisitArrivalDialog({appointment,records,t,onClose,onSaved}){
  const checkIn=!!appointment
  const [search,setSearch]=useState('')
  const form=useForm({resolver:zodResolver(checkIn?createCheckInSchema():createWalkInSchema(t)),defaultValues:checkIn?{payer:appointment.payer}:{patientId:'',branch:'Downtown',doctorId:'karim',visitType:'Examination',payer:'Self-pay',notes:''}})
  const mutation=useVisitMutation(checkIn?checkInAppointment:createWalkIn,{setError:form.setError,onSuccess:onSaved})
  const patient=checkIn?records.patients.find(item=>item.id===appointment.patientId):null
  const late=checkIn?elapsedMinutes(appointment.date+'T'+appointment.time+':00',queueNow(appointment.date)):0
  const [selectedBranch,selectedPatient,selectedDoctor]=useWatch({control:form.control,name:['branch','patientId','doctorId']})
  const {setValue}=form
  useEffect(()=>{if(!checkIn&&!doctors.some(item=>item.id===selectedDoctor&&item.branch===selectedBranch))setValue('doctorId',doctors.find(item=>item.branch===selectedBranch)?.id??'')},[checkIn,selectedBranch,selectedDoctor,setValue])
  const submit=form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate(checkIn?{appointmentId:appointment.id,values}:values)})
  return <DirectoryDialog title={checkIn?t('checkInTitle')+' '+(patient?.name??''):t('walkIn')} width={560} onClose={onClose} onSubmit={submit}
    actionLabel={mutation.isPending?t('saving'):t(checkIn?'checkIn':'createWalkIn')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <p>{checkIn?t('booked')+' '+appointment.time+' · '+t('checkInHint'):t('walkInHint')}</p>
    {checkIn?<>
      {late>15&&<div className="visit-alert visit-tone-warn"><VisitIcon name="alert"/><div><strong>{t('lateTitle')} {late} {t('min')}</strong><p>{t('lateBody')}</p></div></div>}
      <DirectoryField control={form.control} name="payer" label={t('payer')} hint={t('payerHint')} options={['Self-pay','AXA Egypt','MetLife']}/>
    </>:<>
      <div className="visit-patient-picker"><label htmlFor="visit-patient-search">{t('patient')}</label><input id="visit-patient-search" type="search" placeholder={t('search')} value={search} onChange={event=>setSearch(event.target.value)}/>
        <div className="visit-patient-options" role="listbox" aria-label={t('patient')}>{records.patients.filter(item=>(item.name+' '+item.mrn).toLowerCase().includes(search.toLowerCase())).slice(0,5).map(item=><button key={item.id} type="button" role="option" aria-selected={selectedPatient===item.id} onClick={()=>form.setValue('patientId',item.id,{shouldValidate:true})}><strong>{item.name}</strong><small>{item.mrn} · {item.phone}</small></button>)}</div>
        {form.formState.errors.patientId&&<small className="directory-field-error">{form.formState.errors.patientId.message}</small>}
      </div>
      <div className="directory-form-grid">
        <DirectoryField control={form.control} name="branch" label={t('branch')} options={['Downtown','Northgate']}/>
        <DirectoryField control={form.control} name="doctorId" label={t('doctor')} options={[{value:'',label:t('select')},...doctors.filter(item=>item.branch===selectedBranch).map(item=>({value:item.id,label:item.name}))]}/>
        <DirectoryField control={form.control} name="visitType" label={t('visitType')} options={['Examination','Consultation','Follow-up']}/>
        <DirectoryField control={form.control} name="payer" label={t('payer')} options={['Self-pay','AXA Egypt','MetLife']}/>
      </div>
      <DirectoryField control={form.control} name="notes" label={t('notes')} placeholder={t('optional')}/>
    </>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
