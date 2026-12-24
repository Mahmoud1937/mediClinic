import {useState} from 'react'
import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import ClinicButton from '../../../shared/components/ClinicButton'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {assignedBranches} from '../constants/doctorScheduleData'
import {doctorVisitSchema,doctorPriceSchema} from '../schema/doctorSchema'
import {saveDoctorSetting,deleteDoctorSetting} from '../services/doctorsService'
import useDoctorMutation from '../hooks/useDoctorMutation'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function DoctorSettings({directory,doctor,kind,t,arabic,onClose}){
  const pricing=kind==='prices',branches=assignedBranches(directory,doctor).filter(item=>item.isActive)
  const [mode,setMode]=useState('list'),[record,setRecord]=useState(null),[notice,setNotice]=useState('')
  const defaults=pricing?{branchId:branches[0]?.id??'',service:'',price:''}:{visitType:'Examination',duration:20,followUpDays:14}
  const form=useForm({resolver:zodResolver(pricing?doctorPriceSchema(t):doctorVisitSchema(t)),defaultValues:defaults})
  const saved=()=>{setMode('list');setRecord(null);setNotice(t('settingsSaved'))}
  const mutation=useDoctorMutation(saveDoctorSetting,{onSuccess:saved,setError:form.setError})
  const deletion=useDoctorMutation(deleteDoctorSetting,{onSuccess:()=>{saved();setNotice(t('settingsDeleted'))}})
  function edit(item){form.reset(item??defaults);setRecord(item);setMode('edit');mutation.reset();deletion.reset()}
  const busy=mutation.isPending||deletion.isPending
  return <DirectoryDialog title={t(mode==='delete'?'deleteSetting':pricing?'prices':'visitTypes')} width={720} onClose={onClose} onSubmit={mode==='edit'?form.handleSubmit(values=>{if(!busy)mutation.mutate({doctorId:doctor.id,kind,id:record?.id,values})}):mode==='delete'?event=>{event.preventDefault();if(!busy)deletion.mutate({doctorId:doctor.id,kind,id:record.id})}:undefined} actionLabel={mode==='edit'?t('save'):mode==='delete'?t('delete'):undefined} cancelLabel={t('close')} closeLabel={t('close')} danger={mode==='delete'} busy={busy}>
    {notice&&<p role="status">{notice}</p>}
    {mode==='list'?<><PermissionGuard permission={PERMISSIONS.doctorsUpdate}><ClinicButton onClick={()=>edit(null)}>{t('add')}</ClinicButton></PermissionGuard>{!(doctor[kind]??[]).length?<p>{t('noLinkedData')}</p>:<div className="directory-table-scroll"><table className="directory-table doctor-blue-table"><thead><tr>{(pricing?['branch','service','price','actions']:['type','duration','followUpDays','actions']).map(key=><th key={key}>{t(key)}</th>)}</tr></thead><tbody>{doctor[kind].map(item=><tr key={item.id}>{pricing?<><td>{directory.branches.find(branch=>branch.id===item.branchId)?.name}</td><td>{item.service}</td><td>{new Intl.NumberFormat(arabic?'ar-EG':'en-US',{style:'currency',currency:'EGP'}).format(item.price)}</td></>:<><td>{t(item.visitType)}</td><td>{item.duration}</td><td>{item.followUpDays}</td></>}<td><PermissionGuard permission={PERMISSIONS.doctorsUpdate}><div className="directory-row-actions"><button className="directory-icon-button" aria-label={t('edit')} onClick={()=>edit(item)}><DirectoryIcon name="editSmall"/></button><button className="directory-icon-button" aria-label={t('delete')} onClick={()=>{setRecord(item);setMode('delete')}}><DirectoryIcon name="delete"/></button></div></PermissionGuard></td></tr>)}</tbody></table></div>}</>:mode==='delete'?<p>{pricing?record.service:t(record.visitType)}</p>:<>{pricing?<><DirectoryField control={form.control} name="branchId" label={t('branch')} options={branches.map(branch=>({value:branch.id,label:arabic?branch.nameAr||branch.name:branch.name}))}/><DirectoryField control={form.control} name="service" label={t('service')}/><DirectoryField control={form.control} name="price" label={t('price')} type="number" min="0" step="0.01"/></>:<><DirectoryField control={form.control} name="visitType" label={t('type')} options={['Examination','Consultation','Follow-up'].map(value=>({value,label:t(value)}))}/><div className="directory-form-grid"><DirectoryField control={form.control} name="duration" label={t('duration')} type="number" min="5" max="240"/><DirectoryField control={form.control} name="followUpDays" label={t('followUpDays')} type="number" min="0" max="365"/></div></>}<ClinicButton disabled={busy} onClick={()=>setMode('list')}>{t('cancel')}</ClinicButton></>}
    {(mutation.isError||deletion.isError)&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error??deletion.error)}</p>}
  </DirectoryDialog>
}
