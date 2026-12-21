import {useState} from 'react'
import {Link,useLocation,useNavigate} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {referenceDate} from '../../appointments/constants/appointments'
import usePatients from '../hooks/usePatients'
import {patientText} from '../constants/patientCopy'
import {patientAssets} from '../constants/patientAssets'
import {dateText,isArchived,patientAge} from '../constants/patientData'
import {PatientBadge,PatientTable} from '../components/PatientShared'
import PatientIdentityForm from '../components/PatientIdentityForm'
import PatientIcon from '../components/PatientIcon'
import '../styles/patients.css'

export default function PatientsListPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=patientText(arabic),query=usePatients(),navigate=useNavigate(),location=useLocation()
  const [search,setSearch]=useState(''),[status,setStatus]=useState('active'),[gender,setGender]=useState('all'),[page,setPage]=useState(0),[descending,setDescending]=useState(false)
  const records=query.data,patients=records?.patients??[]
  const rows=patients.filter(patient=>(status==='allStatuses'||isArchived(patient)===(status==='archived'))&&(gender==='all'||patient.gender===gender)&&`${patient.name} ${patient.mrn} ${patient.phone} ${patient.nationalId} ${patient.passport}`.toLowerCase().includes(search.toLowerCase()))
  rows.sort((a,b)=>a.name.localeCompare(b.name)*(descending?-1:1))
  const current=Math.min(page,Math.max(0,Math.ceil(rows.length/10)-1)),visible=rows.slice(current*10,current*10+10)
  function clear(){setSearch('');setStatus('active');setGender('all');setPage(0)}
  return <DirectoryShell activeItem="patients" iconAssets={{patients:patientAssets.activeNav}} title={t('patients')} search={search} onSearchChange={value=>{setSearch(value);setPage(0)}} className="patients-workspace">
    <header className="directory-page-header"><div><h1>{t('patients')}</h1><p>{t('subtitle')}</p></div><PermissionGuard permission={PERMISSIONS.patientsCreate}><ClinicButton variant="primary" size="medium" onClick={()=>navigate('/clinic/patients/new')}><PatientIcon name="register"/>{t('register')}</ClinicButton></PermissionGuard></header>
    {query.isPending?<div className="patient-skeleton" role="status" aria-label={t('loading')}>{Array.from({length:10},(_,i)=><span key={i}/>)}</div>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<>
      <section className="patient-filters"><div className="patient-status-tabs">{['active','archived','allStatuses'].map(value=><button key={value} onClick={()=>{setStatus(value);setPage(0)}} aria-pressed={status===value}>{t(value)}<span>{patients.filter(patient=>value==='allStatuses'||isArchived(patient)===(value==='archived')).length}</span></button>)}</div><div className="directory-filters"><label className="directory-search"><DirectoryIcon name="search"/><input value={search} placeholder={t('search')} aria-label={t('search')} onChange={event=>{setSearch(event.target.value);setPage(0)}}/></label><div className="directory-filter patient-gender"><ClinicSelect aria-label={t('gender')} options={[{value:'all',label:t('anyGender')},'Female','Male',{value:'',label:t('notProvided')}]} value={gender} onChange={event=>{setGender(event.target.value);setPage(0)}}/></div></div></section>
      {rows.length?<section className="directory-table-panel"><PatientTable columns={[<button key="sort" onClick={()=>setDescending(!descending)}>{t('patient')}<DirectoryIcon name="sort"/></button>,t('phone'),t('ageGender'),t('lastVisit'),t('nextAppointment'),t('status'),t('actions')]} rows={visible.map(patient=>{
        const completed=records.visits.filter(visit=>visit.patientId===patient.id&&visit.status==='Completed').sort((a,b)=>b.endedAt?.localeCompare(a.endedAt??'')??0)
        const upcoming=records.appointments.filter(item=>item.patientId===patient.id&&item.date>=referenceDate&&['pending','confirmed','reschedule'].includes(item.status)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))[0]
        return {id:patient.id,cells:[<><Link className="directory-name" to={'/clinic/patients/'+patient.id}>{patient.name}</Link><small>{patient.mrn} {patient.allergies.some(item=>item.isActive)&&<PatientBadge tone="critical">{t('allergy')}</PatientBadge>}</small></>,patient.phone||'—',`${patientAge(patient)??'—'} ${arabic?'سنة':'y'} · ${patient.gender||'—'}`,completed[0]?dateText(completed[0].endedAt,arabic):<span className="directory-muted">{t('none')}</span>,upcoming?`${dateText(upcoming.date,arabic)} · ${upcoming.time}`:<span className="directory-muted">{t('none')}</span>,<PatientBadge tone={isArchived(patient)?'neutral':'good'}>{t(isArchived(patient)?'archived':'active')}</PatientBadge>,<Link className="clinic-button" to={'/clinic/patients/'+patient.id}>{t('open')}</Link>]}
      })} empty={t('noRecords')}/><footer className="patient-pagination"><span>{t('showing')} {current*10+1}–{Math.min((current+1)*10,rows.length)} {t('of')} {rows.length}</span><nav aria-label={t('patients')}><ClinicButton disabled={!current} onClick={()=>setPage(current-1)}>{t('previous')}</ClinicButton>{Array.from({length:Math.ceil(rows.length/10)},(_,index)=><ClinicButton key={index} variant={current===index?'primary':'ghost'} aria-current={current===index?'page':undefined} onClick={()=>setPage(index)}>{index+1}</ClinicButton>)}<ClinicButton disabled={(current+1)*10>=rows.length} onClick={()=>setPage(current+1)}>{t('next')}</ClinicButton></nav></footer></section>:<section className="directory-empty"><DirectoryIcon name="empty"/><h2>{t(patients.length?'noMatches':'empty')}</h2><p>{t(patients.length?'noMatchesHint':'emptyHint')}</p>{patients.length?<ClinicButton onClick={clear}>{t('clear')}</ClinicButton>:<PermissionGuard permission={PERMISSIONS.patientsCreate}><ClinicButton variant="primary" onClick={()=>navigate('/clinic/patients/new')}>{t('register')}</ClinicButton></PermissionGuard>}</section>}
      {location.pathname.endsWith('/new')&&<PatientIdentityForm patients={patients} t={t} onClose={()=>navigate('/clinic/patients')} onSaved={patient=>navigate('/clinic/patients/'+patient.id)}/>}
    </>}
  </DirectoryShell>
}
