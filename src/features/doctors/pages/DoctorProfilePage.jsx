import {useState} from 'react'
import {Link,useLocation,useParams,useSearchParams} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {useQuery} from '@tanstack/react-query'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import PermissionGuard from '../../auth/components/PermissionGuard'
import usePermission from '../../auth/hooks/usePermission'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {doctorUser,doctorSpecialty} from '../../../shared/constants/clinicDirectoryData'
import {appointmentRecordsKey} from '../../appointments/constants/appointmentQueries'
import {getAppointmentRecords} from '../../appointments/services/appointmentsService'
import {doctorText} from '../constants/doctorsCopy'
import {doctorTabs} from '../constants/doctorScheduleData'
import useDoctorsQuery from '../hooks/useDoctorsQuery'
import DoctorHero from '../components/DoctorHero'
import DoctorProfileForm from '../components/DoctorProfileForm'
import DoctorRecordForm from '../components/DoctorRecordForm'
import DoctorConfirmation from '../components/DoctorConfirmation'
import DoctorRecordTable from '../components/DoctorRecordTable'
import DoctorWeeklyHours from '../components/DoctorWeeklyHours'
import DoctorBookableTime from '../components/DoctorBookableTime'
import DoctorExceptions from '../components/DoctorExceptions'
import DoctorHistory from '../components/DoctorHistory'
import DoctorSkeleton from '../components/DoctorSkeleton'
import DoctorSettings from '../components/DoctorSettings'
import {DoctorHoursForm,DoctorExceptionForm,DoctorConflictDialog,DoctorScheduleDelete} from '../components/DoctorScheduleDialogs'

function Card({title,subtitle,icon,children}){return <section className="directory-card"><header className="doctor-card-header"><span className="doctor-icon-tile"><DirectoryIcon name={icon}/></span><div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div></header>{children}</section>}
function DoctorProfileContent({directory,doctor,tab,arabic,t}){
  const location=useLocation(),[params]=useSearchParams(),canReadAppointments=usePermission(PERMISSIONS.appointmentsRead)
  const [dialog,setDialog]=useState(null),[notice,setNotice]=useState(location.state?.notice??'')
  const records=useQuery({queryKey:appointmentRecordsKey,queryFn:getAppointmentRecords,enabled:canReadAppointments&&tab==='exceptions',retry:false,staleTime:30000})
  const user=doctorUser(directory,doctor),specialty=doctorSpecialty(directory,doctor)
  const close=()=>setDialog(null),saved=action=>{close();setNotice(action)}
  const recordTable=kind=><DoctorRecordTable doctor={doctor} kind={kind} t={t} onAdd={()=>setDialog({kind})} onEdit={record=>setDialog({kind,record})} onDelete={record=>setDialog({kind:'deleteRecord',record,recordKind:kind})}/>
  return <>
    {notice&&<div className="directory-save-notice" role="status">{t(notice)}</div>}
    <DoctorHero directory={directory} doctor={doctor} tab={tab} arabic={arabic} t={t} onEdit={()=>setDialog({kind:'profile'})} onStatus={()=>setDialog({kind:'status'})}/>
    {!doctor.isActive&&<div className="directory-alert directory-inactive-alert"><DirectoryIcon name="warning"/><p>{t('inactiveHint')}</p></div>}
    {tab==='profile'&&<div className="doctor-profile-columns"><div className="doctor-profile-main">
      <Card title={t('professional')} subtitle={t('professionalHint')} icon="steth"><dl className="doctor-details-grid">
        {[[t('specialty'),arabic?specialty.nameAr:specialty.name],[t('clinicalRank'),t(doctor.clinicalRank)],[t('academic'),doctor.academicTitle?t(doctor.academicTitle):t('none')],[t('licenseLabel'),doctor.licenseNumber||'—'],[t('branches'),user.branches.join(', ')||'—']].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        <div><dt>{t('userAccount')}</dt><dd><PermissionGuard permission={PERMISSIONS.usersRead} fallback={arabic?user.nameAr:user.name}><Link className="directory-text-link" to={'/clinic/users/'+user.id}>{arabic?user.nameAr:user.name}</Link></PermissionGuard></dd></div><div><dt>{t('email')}</dt><dd><bdi>{user.email}</bdi></dd></div>
      </dl></Card>{recordTable('education')}{recordTable('experience')}
    </div><aside className="doctor-profile-side"><Card title={t('bio')} icon="file"><p>{doctor.bio||t('notProvided')}</p></Card>
      <Card title={t('visitPrices')} subtitle={t('visitPricesHint')} icon="layers"><div className="doctor-related">{[['visitTypes','visitTypesHint','timer','visitOverrides'],['prices','pricesHint','tag','prices']].map(([label,hint,icon,kind])=><button key={label} onClick={()=>setDialog({kind:'settings',settingKind:kind})}><DirectoryIcon name={icon}/><span><strong>{t(label)}</strong><small>{t(hint)}</small></span><DirectoryIcon name="chevron"/></button>)}</div></Card></aside></div>}
    {tab==='hours'&&<DoctorWeeklyHours directory={directory} doctor={doctor} t={t} arabic={arabic} onAdd={(branchId,day)=>setDialog({kind:'hours',branchId,day})} onEdit={record=>setDialog({kind:'hours',record})} onDelete={record=>setDialog({kind:'deleteSchedule',record,recordKind:'hours'})}/>}
    {tab==='bookable'&&<DoctorBookableTime directory={directory} doctor={doctor} t={t} arabic={arabic}/>}
    {tab==='history'&&<DoctorHistory doctor={doctor} t={t} arabic={arabic}/>}
    {tab==='exceptions'&&(canReadAppointments&&records.isPending?<DoctorSkeleton t={t}/>:records.isError?<QueryErrorState error={records.error} onRetry={()=>records.refetch()}/>:<DoctorExceptions directory={directory} doctor={doctor} records={records.data} t={t} arabic={arabic} onAdd={()=>setDialog({kind:'exception'})} onDelete={record=>setDialog({kind:'deleteSchedule',record,recordKind:'exception'})} onReview={(exception,conflicts)=>setDialog({kind:'conflicts',values:exception,existing:exception,conflicts})}/>)}
    <PermissionGuard permission={PERMISSIONS.doctorsUpdate}>
      {dialog?.kind==='profile'&&<DoctorProfileForm directory={directory} doctor={doctor} t={t} onClose={close} onSaved={()=>saved('updated')} previewErrors={params.get('state')==='errors'}/>}
      {['education','experience'].includes(dialog?.kind)&&<DoctorRecordForm kind={dialog.kind} doctor={doctor} record={dialog.record} t={t} onClose={close} onSaved={()=>saved(dialog.kind+'Saved')}/>}
      {['status','deleteRecord'].includes(dialog?.kind)&&<DoctorConfirmation doctor={doctor} kind={dialog.recordKind} record={dialog.record} t={t} onClose={close} onSaved={()=>saved(dialog.kind==='deleteRecord'?dialog.recordKind+'Deleted':doctor.isActive?'deactivated':'reactivated')}/>}
      {dialog?.kind==='hours'&&<DoctorHoursForm directory={directory} doctor={doctor} record={dialog.record} branchId={dialog.branchId} day={dialog.day} t={t} arabic={arabic} onClose={close} onSaved={()=>saved('hoursSaved')}/>}
      {dialog?.kind==='exception'&&<DoctorExceptionForm directory={directory} doctor={doctor} records={records.data} t={t} arabic={arabic} onClose={close} onSaved={()=>saved('exceptionSaved')} onReview={(values,conflicts)=>setDialog({kind:'conflicts',values,conflicts})}/>}
      {dialog?.kind==='conflicts'&&<DoctorConflictDialog directory={directory} doctor={doctor} values={dialog.values} existing={dialog.existing} conflicts={dialog.conflicts} records={records.data} t={t} onClose={close} onSaved={()=>saved('exceptionSaved')}/>}
      {dialog?.kind==='deleteSchedule'&&<DoctorScheduleDelete doctor={doctor} record={dialog.record} kind={dialog.recordKind} t={t} onClose={close} onSaved={()=>saved(dialog.recordKind==='hours'?'hoursDeleted':'exceptionDeleted')}/>}
    </PermissionGuard>
    {dialog?.kind==='settings'&&<DoctorSettings directory={directory} doctor={doctor} kind={dialog.settingKind} t={t} arabic={arabic} onClose={close}/>}
  </>
}
export default function DoctorProfilePage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=doctorText(arabic)
  const {doctorId,tab:tabParam}=useParams(),tab=doctorTabs.includes(tabParam)?tabParam:'profile'
  const query=useDoctorsQuery(),directory=query.data,doctor=directory?.doctors.find(item=>item.id===doctorId),user=doctor?doctorUser(directory,doctor):null
  return <DirectoryShell className="doctor-workspace" title={user?(arabic?user.nameAr:user.name):t('doctors')}>
    {query.isPending?<DoctorSkeleton t={t}/>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:!doctor?<section className="directory-empty"><h1>{t('unavailable')}</h1><Link to="/clinic/doctors">{t('doctors')}</Link></section>:<DoctorProfileContent key={doctor.id} directory={directory} doctor={doctor} tab={tab} arabic={arabic} t={t}/>}
  </DirectoryShell>
}
