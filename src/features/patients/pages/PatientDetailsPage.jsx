import {useState} from 'react'
import {Link,useNavigate,useParams} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import ClinicButton from '../../../shared/components/ClinicButton'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import useAuth from '../../auth/hooks/useAuth'
import useBranch from '../../auth/hooks/useBranch'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {initials,doctors,referenceDate} from '../../appointments/constants/appointments'
import usePatients,{usePatientMutation} from '../hooks/usePatients'
import {patientText} from '../constants/patientCopy'
import {patientAssets} from '../constants/patientAssets'
import {patientTabs,isArchived,patientAge} from '../constants/patientData'
import {setPatientArchived,changePatientRecord} from '../services/patientsService'
import {readPatientFile} from '../services/patientFiles'
import PatientIcon from '../components/PatientIcon'
import {PatientBadge} from '../components/PatientShared'
import PatientIdentityForm from '../components/PatientIdentityForm'
import PatientRecordForm from '../components/PatientRecordForm'
import PatientOverview from '../components/PatientOverview'
import {PatientContacts,PatientAllergies,PatientAppointments,PatientMedicalHistory} from '../components/PatientClinicalTabs'
import PatientDocuments from '../components/PatientDocuments'
import {PatientPlans,PatientBilling} from '../components/PatientPlansBilling'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import '../styles/patients.css'

export default function PatientDetailsPage(){
  const {patientId,tab:requestedTab}=useParams(),navigate=useNavigate(),{i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=patientText(arabic)
  const query=usePatients(),{hasPermission}=useAuth(),{activeBranch}=useBranch()
  const [dialog,setDialog]=useState(null),[notice,setNotice]=useState(''),[attachmentError,setAttachmentError]=useState('')
  const records=query.data,patient=records?.patients.find(item=>item.id===patientId)
  const tab=patientTabs.some(([id])=>id===requestedTab)?requestedTab:'overview'
  const archived=patient?isArchived(patient):false
  const canEdit=hasPermission(PERMISSIONS.patientsUpdate)&&!archived,canContact=hasPermission(PERMISSIONS.patientsContacts)&&!archived
  const canBook=hasPermission(PERMISSIONS.appointmentsCreate)&&!archived
  const appointments=records?.appointments.filter(item=>item.patientId===patientId&&(!activeBranch||(item.branch??doctors.find(doctor=>doctor.id===item.doctorId)?.branch)===activeBranch.name))??[]
  const visits=records?.visits.filter(item=>item.patientId===patientId&&(!activeBranch||item.branch===activeBranch.name))??[]
  function saved(){setDialog(null);setNotice(t('saved'))}
  const archiveMutation=usePatientMutation(setPatientArchived,{onSuccess:saved}),recordMutation=usePatientMutation(changePatientRecord,{onSuccess:saved})
  function record(kind,item){setDialog({kind,record:item})}
  function change(kind,id){recordMutation.mutate({patientId,kind,id})}
  function book(){navigate('/clinic/appointments/new',{state:{patientId:patient.id,branch:activeBranch?.name}})}
  async function openFile(file){setAttachmentError('');try{const blob=await readPatientFile(file.id);if(!blob){setAttachmentError(t('fileMissing'));return}const url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=file.name;anchor.click();setTimeout(()=>URL.revokeObjectURL(url),10000)}catch{setAttachmentError(t('fileMissing'))}}
  const base='/clinic/patients/'+patientId
  const upcoming=appointments.filter(item=>item.date>=referenceDate&&['confirmed','pending','reschedule'].includes(item.status))
  const title=patient?t('patients')+' › '+patient.name:t('patients')
  return <DirectoryShell activeItem="patients" title={title} className="patients-workspace" iconAssets={{patients:patientAssets.activeNav}}>
    {query.isPending?<div className="patient-skeleton" role="status" aria-label={t('loading')}>{Array.from({length:8},(_,index)=><span key={index}/>)}</div>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:!patient?<section className="directory-empty"><h1>{t('notAvailable')}</h1><p>{t('notAvailableHint')}</p><Link className="clinic-button" to="/clinic/patients">{t('back')}</Link></section>:<>
      <section className="patient-hero"><div className="doctor-banner"/><div className="patient-hero-body"><span className="patient-hero-avatar">{patient.photo?<img src={patient.photo} alt={patient.name}/>:initials(patient.name)}</span><div className="patient-hero-copy"><div className="patient-hero-name"><h1>{patient.name}</h1><PatientBadge tone={archived?'neutral':'good'}>{t(archived?'archived':'active')}</PatientBadge></div><p>{patient.mrn} · {patientAge(patient)??'—'} {arabic?'سنة':'y'} · {patient.gender||t('notProvided')}</p><div className="patient-hero-meta"><span><PatientIcon name="phone"/>{patient.phone||'—'}</span><span><PatientIcon name="calendarSmall"/>{upcoming.length} {t('upcoming').toLowerCase()}</span><span><PatientIcon name="activity"/>{visits.filter(visit=>visit.status==='Completed').length} {t('medicalHistory').toLowerCase()}</span></div></div><div className="patient-hero-actions">{canBook&&<ClinicButton variant="primary" size="medium" onClick={book}><PatientIcon name="book"/>{t('book')}</ClinicButton>}{hasPermission(PERMISSIONS.messagesSend)&&!archived&&<ClinicButton size="medium" onClick={()=>setDialog({kind:!patient.phone?'noPhone':!appointments.length?'noAppointment':'message'})}><PatientIcon name="mail"/>{t('message')}</ClinicButton>}{canEdit&&<ClinicButton size="medium" onClick={()=>setDialog({kind:'edit'})}><PatientIcon name="edit"/>{t('edit')}</ClinicButton>}{hasPermission(PERMISSIONS.patientsArchive)&&<ClinicButton size="medium" onClick={()=>setDialog({kind:'archive'})}><PatientIcon name="power"/>{t(archived?'reactivate':'archive')}</ClinicButton>}</div></div>
        <nav className="patient-tabs" aria-label={t('patients')}>{patientTabs.map(([id,en,ar])=><Link key={id} to={id==='overview'?base:base+'/'+id} aria-current={tab===id?'page':undefined}>{arabic?ar:en}{['appointments','history','contacts'].includes(id)&&<span>{id==='appointments'?appointments.length:id==='history'?visits.length:patient.contacts.length}</span>}</Link>)}</nav>
      </section>
      {archived&&<div className="directory-alert directory-inactive-alert">{t('archivedHint')}</div>}
      {!!patient.allergies.filter(item=>item.isActive).length&&<div className="patient-allergy-banner"><PatientIcon name="warning"/><strong>{t('allergies')}</strong>{patient.allergies.filter(item=>item.isActive).map(item=><PatientBadge key={item.id}>{item.substance} · {item.severity}</PatientBadge>)}</div>}
      {notice&&<p className="patient-save-notice" role="status">{notice}</p>}
      {(recordMutation.isError||attachmentError)&&<p role="alert" className="directory-field-error">{attachmentError||getErrorMessage(recordMutation.error)}</p>}
      {tab==='overview'&&<PatientOverview patient={patient} appointments={upcoming} visits={visits} t={t} arabic={arabic} onEdit={canEdit?()=>setDialog({kind:'edit'}):null} onContact={canContact?()=>record('contact'):null} onBook={canBook?book:null}/>}
      {tab==='appointments'&&<PatientAppointments appointments={appointments} t={t} arabic={arabic} onBook={canBook?book:null}/>}
      {tab==='history'&&<PatientMedicalHistory patient={patient} visits={visits} t={t} arabic={arabic}/>}
      {tab==='allergies'&&<PatientAllergies patient={patient} t={t} onAdd={canEdit?record:null} onEdit={canEdit?record:null} onToggle={change}/>}
      {tab==='contacts'&&<PatientContacts patient={patient} t={t} onAdd={canContact?()=>record('contact'):null} onEdit={canContact?item=>record('contact',item):null} onRemove={item=>setDialog({kind:'removeContact',record:item})}/>}
      {tab==='documents'&&<PatientDocuments patient={patient} t={t} arabic={arabic} onUpload={canEdit?()=>record('upload'):null} onRequest={canEdit?()=>record('request'):null} onOpen={openFile} onRevoke={canEdit?id=>change('request',id):null}/>}
      {tab==='plans'&&<PatientPlans patient={patient} records={records} t={t} arabic={arabic} onPlan={canEdit?()=>record('plan'):null} onConsent={canEdit?()=>record('consent'):null} onView={item=>setDialog({kind:'view',record:item})}/>}
      {tab==='billing'&&<PatientBilling patient={patient} records={records} visits={visits} t={t} arabic={arabic} onCreate={!archived&&hasPermission(PERMISSIONS.invoicesCreate)?()=>record('invoice'):null} onView={item=>setDialog({kind:'view',record:item})}/>}
      {dialog?.kind==='edit'&&<PatientIdentityForm patient={patient} patients={records.patients} t={t} onClose={()=>setDialog(null)} onSaved={saved}/>}
      {dialog&&['contact','allergy','condition','upload','request','message','plan','consent','invoice'].includes(dialog.kind)&&<PatientRecordForm key={dialog.kind+(dialog.record?.id??'')} kind={dialog.kind} record={dialog.record} patient={patient} records={records} t={t} arabic={arabic} onClose={()=>setDialog(null)} onSaved={saved}/>}
      {dialog?.kind==='archive'&&<DirectoryDialog title={t(archived?'reactivate':'archive')+' '+patient.name+'?'} width={480} danger={!archived} onClose={()=>setDialog(null)} actionLabel={t(archived?'reactivate':'archive')} cancelLabel={t('cancel')} busy={archiveMutation.isPending} onSubmit={event=>{event.preventDefault();archiveMutation.mutate({id:patient.id,archived:!archived})}}><p>{t(archived?'reactivateHint':'archiveHint')}</p>{archiveMutation.isError&&<p role="alert">{getErrorMessage(archiveMutation.error)}</p>}</DirectoryDialog>}
      {dialog?.kind==='removeContact'&&<DirectoryDialog title={t('removeContact')} width={460} danger onClose={()=>setDialog(null)} actionLabel={t('remove')} cancelLabel={t('cancel')} busy={recordMutation.isPending} onSubmit={event=>{event.preventDefault();change('contact',dialog.record.id)}}><p>{t('removeHint')} {dialog.record.name}</p>{recordMutation.isError&&<p role="alert">{getErrorMessage(recordMutation.error)}</p>}</DirectoryDialog>}
      {dialog&&['noPhone','noAppointment','view'].includes(dialog.kind)&&<DirectoryDialog title={dialog.kind==='view'?dialog.record.name||dialog.record.number||t('view'):t('message')} onClose={()=>setDialog(null)} cancelLabel={t('close')}><p>{dialog.kind==='view'?dialog.record.description||dialog.record.status:t(dialog.kind)}</p>{dialog.kind==='noPhone'&&canEdit&&<ClinicButton onClick={()=>setDialog({kind:'edit'})}>{t('edit')}</ClinicButton>}</DirectoryDialog>}
    </>}
  </DirectoryShell>
}
