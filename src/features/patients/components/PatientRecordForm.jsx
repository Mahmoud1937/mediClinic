import {useState} from 'react'
import {useForm,useWatch,Controller} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import {fileTypes,dateText} from '../constants/patientData'
import {recordSchema} from '../schema/patientSchema'
import {savePatientRecord} from '../services/patientsService'
import {usePatientMutation} from '../hooks/usePatients'
import {doctors} from '../../appointments/constants/appointments'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

const titles={contact:'addContact',allergy:'addAllergy',condition:'addCondition',upload:'upload',request:'request',message:'message',plan:'newPlan',consent:'addConsent',invoice:'createInvoice'}
export default function PatientRecordForm({kind,record,patient,records,t,arabic,onClose,onSaved}){
  const [file,setFile]=useState(null)
  const [defaultExpiry]=useState(()=>new Date(Date.now()+7*86400000).toISOString().slice(0,16))
  const appointments=records.appointments.filter(item=>item.patientId===patient.id),visits=records.visits.filter(item=>item.patientId===patient.id)
  const form=useForm({resolver:zodResolver(recordSchema(kind,t)),defaultValues:{name:'',relationship:'',phone:'',guardian:false,emergency:false,substance:'',reaction:'',severity:'Not specified',notes:'',onset:'',status:'Active',type:'Lab result',visitId:'',orderId:'',description:'',expiresAt:defaultExpiry,instructions:'',appointmentId:appointments[0]?.id??'',channel:'WhatsApp',message:'',total:0,...record}})
  const visitId=useWatch({control:form.control,name:'visitId'}),message=useWatch({control:form.control,name:'message'})
  const orders=visits.find(visit=>visit.id===visitId)?.clinical?.orders??[]
  const mutation=usePatientMutation(savePatientRecord,{setError:form.setError,onSuccess:onSaved})
  const field=(name,label,props={})=><DirectoryField key={name} control={form.control} name={name} label={t(label)} {...props}/>
  const visitField=field('visitId','visit',{options:[{value:'',label:t('patientRecord')},...visits.map(visit=>({value:visit.id,label:dateText(visit.checkedInAt,arabic)+' · '+(doctors.find(doctor=>doctor.id===visit.doctorId)?.name??'')}))]})
  const orderField=field('orderId','order',{options:[{value:'',label:t('notProvided')},...orders.filter(order=>order.id).map(order=>({value:order.id,label:order.name||order.text||order.id}))]})
  return <DirectoryDialog title={t(record?'editRecord':titles[kind])} width={['upload','request'].includes(kind)?580:kind==='message'?640:560} onClose={onClose} onSubmit={form.handleSubmit(values=>{if(kind==='upload'&&!file){form.setError('file',{message:t('fileError')});return}mutation.mutate({patientId:patient.id,kind,id:record?.id,values,file})})} actionLabel={t(kind==='message'?'sendNow':kind==='request'?'createRequest':'save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    {kind==='contact'&&<><div className="directory-form-grid">{field('name','name')}{field('phone','phone',{type:'tel'})}{field('relationship','relationship')}</div><div className="patient-checkboxes">{[['guardian','guardian'],['emergency','emergency']].map(([name,label])=><Controller key={name} control={form.control} name={name} render={({field})=><label className="directory-checkbox"><input type="checkbox" checked={field.value} onChange={field.onChange}/>{t(label)}</label>}/>)}</div></>}
    {kind==='allergy'&&<div className="directory-form-grid">{field('substance','substance')}{field('reaction','reaction')}{field('severity','severity',{options:['Not specified','Mild','Moderate','Severe']})}{field('notes','notes')}</div>}
    {kind==='condition'&&<div className="directory-form-grid">{field('name','condition')}{field('onset','onset',{type:'date'})}{field('status','status',{options:['Active','Resolved']})}{field('notes','notes')}</div>}
    {kind==='upload'&&<><div className="directory-field"><label htmlFor="patient-document">{t('file')}</label><input id="patient-document" type="file" accept="application/pdf,image/png,image/jpeg,image/webp" onChange={event=>{setFile(event.target.files[0]??null);form.clearErrors('file')}}/><small>{form.formState.errors.file?.message??t('fileHint')}</small></div><div className="directory-form-grid">{field('type','type',{options:fileTypes})}{visitField}{orderField}{field('description','description')}</div></>}
    {kind==='request'&&<><div className="directory-form-grid">{field('type','type',{options:fileTypes})}{visitField}{orderField}{field('expiresAt','expiresAt',{type:'datetime-local'})}</div>{field('instructions','instructions',{textarea:true})}</>}
    {kind==='message'&&<>{field('appointmentId','aboutAppointment',{options:appointments.map(item=>({value:item.id,label:dateText(item.date,arabic)+' · '+item.time+' · '+(doctors.find(doctor=>doctor.id===item.doctorId)?.name??'')}))})}<div className="directory-form-grid">{field('channel','channel',{options:['WhatsApp','SMS'],hint:patient.phone})}<div className="directory-field"><label htmlFor="patient-message-template">{t('startFrom')}</label><select id="patient-message-template" className="patient-native-select" onChange={event=>form.setValue('message',event.target.value==='early'?`Hello ${patient.name.split(' ')[0]}, please arrive 15 minutes before your appointment to complete your file.`:event.target.value==='reminder'?`Hello ${patient.name.split(' ')[0]}, this is a reminder of your upcoming appointment.`:'')}><option value="">{t('optional')}</option><option value="early">Please arrive early</option><option value="reminder">Appointment reminder</option></select></div></div>{field('message','messageBody',{textarea:true,maxLength:500,hint:t('messageHint')})}<small className="directory-muted">{message.length} / 500</small></>}
    {['plan','consent'].includes(kind)&&<>{field('name','name')}{field('description','description',{textarea:true})}</>}
    {kind==='invoice'&&<>{field('description','description')}{field('total','total',{type:'number',min:0,step:'0.01'})}</>}
    {mutation.isError&&<p role="alert" className="directory-field-error">{mutation.error.code==='patientValidation'?Object.values(mutation.error.fields)[0]:getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
