import {useRef} from 'react'
import {useForm,Controller} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {useQueryClient} from '@tanstack/react-query'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import ClinicButton from '../../../shared/components/ClinicButton'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {appointmentRecordsKey} from '../../appointments/constants/appointmentQueries'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {assignedBranches,doctorDays,dayLabel,doctorExceptionConflicts} from '../constants/doctorScheduleData'
import {doctorHoursSchema,doctorExceptionSchema} from '../schema/doctorSchema'
import {saveDoctorHours,deleteDoctorHours,saveDoctorException,deleteDoctorException,rescheduleDoctorConflicts} from '../services/doctorsService'
import useDoctorMutation from '../hooks/useDoctorMutation'
import useAuth from '../../auth/hooks/useAuth'

export function DoctorHoursForm({directory,doctor,record,branchId,day,t,arabic,onClose,onSaved}){
  const branches=assignedBranches(directory,doctor).filter(branch=>branch.isActive)
  const form=useForm({resolver:zodResolver(doctorHoursSchema(t)),defaultValues:{branchId:record?.branchId??branchId??branches[0]?.id??'',days:record?[record.day]:day?[day]:[],from:record?.from??'09:00',to:record?.to??'17:00',active:record?.active??true}})
  const mutation=useDoctorMutation(saveDoctorHours,{onSuccess:onSaved,setError:form.setError})
  return <DirectoryDialog title={t(record?'editHours':'addHours')} onClose={onClose} onSubmit={form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate({doctorId:doctor.id,id:record?.id,values})})} actionLabel={t('save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <DirectoryField control={form.control} name="branchId" label={t('branch')} hint={t('hoursBranchHint')} disabled={mutation.isPending} options={branches.map(branch=>({value:branch.id,label:arabic?branch.nameAr||branch.name:branch.name}))}/>
    <Controller control={form.control} name="days" render={({field,fieldState})=><fieldset className="doctor-day-field"><legend>{t('days')}</legend><div>{doctorDays.map(key=><label key={key} className={field.value.includes(key)?'is-selected':''}><input type="checkbox" checked={field.value.includes(key)} disabled={!!record||mutation.isPending} onChange={event=>field.onChange(event.target.checked?[...field.value,key]:field.value.filter(item=>item!==key))}/>{dayLabel(key,arabic)}</label>)}</div>{fieldState.error&&<small className="directory-field-error">{fieldState.error.message}</small>}</fieldset>}/>
    <div className="directory-form-grid"><DirectoryField control={form.control} name="from" label={t('starts')} type="time" disabled={mutation.isPending}/><DirectoryField control={form.control} name="to" label={t('ends')} type="time" disabled={mutation.isPending}/></div>
    <Controller control={form.control} name="active" render={({field})=><label className="directory-checkbox"><input type="checkbox" checked={field.value} onChange={event=>field.onChange(event.target.checked)} disabled={mutation.isPending}/>{t('active')}</label>}/>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
export function DoctorExceptionForm({directory,doctor,records,t,arabic,onClose,onSaved,onReview}){
  const branches=assignedBranches(directory,doctor).filter(branch=>branch.isActive)
  const form=useForm({resolver:zodResolver(doctorExceptionSchema(t)),defaultValues:{branchId:branches[0]?.id??'',type:'leave',start:'',end:'',reason:''}})
  const mutation=useDoctorMutation(saveDoctorException,{onSuccess:onSaved,setError:form.setError})
  const submit=values=>{if(mutation.isPending)return;const branch=branches.find(item=>item.id===values.branchId),conflicts=records?doctorExceptionConflicts(records,doctor,values,branch):[];if(conflicts.length)onReview(values,conflicts);else mutation.mutate({doctorId:doctor.id,values})}
  return <DirectoryDialog title={t('addException')} onClose={onClose} onSubmit={form.handleSubmit(submit)} actionLabel={t('save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <div className="directory-form-grid"><DirectoryField control={form.control} name="branchId" label={t('branch')} options={branches.map(branch=>({value:branch.id,label:arabic?branch.nameAr||branch.name:branch.name}))}/><DirectoryField control={form.control} name="type" label={t('type')} options={['leave','unavailable','extra'].map(value=>({value,label:t(value==='unavailable'?'unavailableType':value)}))}/></div>
    <div className="directory-form-grid"><DirectoryField control={form.control} name="start" label={t('starts')} type="datetime-local"/><DirectoryField control={form.control} name="end" label={t('ends')} type="datetime-local"/></div><DirectoryField control={form.control} name="reason" label={t('reason')}/>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
export function DoctorConflictDialog({directory,doctor,values,existing,conflicts,records,t,onClose,onSaved}){
  const saved=useRef(existing?{directory,result:existing}:null),client=useQueryClient(),{user}=useAuth()
  const mutation=useDoctorMutation(async({mark})=>{
    if(!saved.current)saved.current=await saveDoctorException({doctorId:doctor.id,values})
    client.setQueryData(['clinic-directory',user.clinicId],saved.current.directory)
    if(mark){const changed=await rescheduleDoctorConflicts({doctorId:doctor.id,exception:saved.current.result,branch:directory.branches.find(item=>item.id===values.branchId),appointmentIds:conflicts.map(item=>item.id)});saved.current={...changed,result:saved.current.result}}
    await client.invalidateQueries({queryKey:appointmentRecordsKey})
    return saved.current
  },{onSuccess:onSaved})
  return <DirectoryDialog title={`${t('reviewConflicts')} (${conflicts.length})`} width={640} onClose={onClose} onSubmit={event=>{event.preventDefault();if(!mutation.isPending)mutation.mutate({mark:false})}} actionLabel={t('leaveForNow')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    <p className="directory-alert">{t('conflictsHint')}</p><div className="directory-table-scroll"><table className="directory-table doctor-blue-table"><thead><tr><th>{t('patient')}</th><th>{t('starts')}</th></tr></thead><tbody>{conflicts.map(item=><tr key={item.id}><td>{records.patients.find(patient=>patient.id===item.patientId)?.name??item.patientId}</td><td><bdi>{item.date} {item.time}</bdi></td></tr>)}</tbody></table></div>
    <PermissionGuard permission={PERMISSIONS.appointmentsUpdate}><ClinicButton variant="primary" disabled={mutation.isPending} onClick={()=>mutation.mutate({mark:true})}>{t('markReschedule')}</ClinicButton></PermissionGuard>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
export function DoctorScheduleDelete({doctor,record,kind,t,onClose,onSaved}){
  const mutation=useDoctorMutation(kind==='hours'?deleteDoctorHours:deleteDoctorException,{onSuccess:onSaved})
  return <DirectoryDialog title={t(kind==='hours'?'deleteHours':'deleteException')} width={480} onClose={onClose} onSubmit={event=>{event.preventDefault();if(!mutation.isPending)mutation.mutate({doctorId:doctor.id,id:record.id})}} actionLabel={t('delete')} cancelLabel={t('cancel')} closeLabel={t('close')} danger busy={mutation.isPending}>
    <p>{kind==='hours'?`${record.from}–${record.to}`:`${record.start} – ${record.end} · ${record.reason}`}</p>{mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
