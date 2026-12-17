import {useState} from 'react'
import {Link,useLocation,useParams,useSearchParams} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import {doctorUser,doctorSpecialty} from '../../../shared/constants/clinicDirectoryData'
import {doctorText} from '../constants/doctorsCopy'
import useDoctorsQuery from '../hooks/useDoctorsQuery'
import DoctorHero from '../components/DoctorHero'
import DoctorProfileForm from '../components/DoctorProfileForm'
import DoctorRecordForm from '../components/DoctorRecordForm'
import DoctorConfirmation from '../components/DoctorConfirmation'
import DoctorRecordTable from '../components/DoctorRecordTable'

function Card({title,subtitle,icon,children}){return <section className="directory-card"><header className="doctor-card-header">{icon&&<span className="doctor-icon-tile"><DirectoryIcon name={icon}/></span>}<div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div></header>{children}</section>}
export default function DoctorProfilePage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=doctorText(arabic)
  const {doctorId,tab:tabParam}=useParams(),tab=['education','experience'].includes(tabParam)?tabParam:'profile'
  const query=useDoctorsQuery(),location=useLocation(),[params]=useSearchParams()
  const [dialog,setDialog]=useState(null),[notice,setNotice]=useState(location.state?.notice??'')
  const directory=query.data,doctor=directory?.doctors.find(item=>item.id===doctorId)
  const user=doctor?doctorUser(directory,doctor):null,specialty=doctor?doctorSpecialty(directory,doctor):null
  const close=()=>setDialog(null)
  const saved=action=>{setDialog(null);setNotice(action)}
  return <DirectoryShell title={user?(arabic?user.nameAr:user.name):t('doctors')}>
    {query.isPending?<p role="status">{t('loading')}</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:!doctor?<section className="directory-empty"><h1>{t('unavailable')}</h1><Link to="/clinic/doctors">{t('doctors')}</Link></section>:<>
      {notice&&<div className="directory-save-notice" role="status">{t(notice)}</div>}
      <DoctorHero directory={directory} doctor={doctor} tab={tab} arabic={arabic} t={t} onEdit={()=>setDialog({kind:'profile'})} onStatus={()=>setDialog({kind:'status'})}/>
      {!doctor.isActive&&<div className="directory-alert directory-inactive-alert"><DirectoryIcon name="warning"/><p>{t('inactiveHint')}</p></div>}
      {tab==='profile'?<div className="doctor-profile-columns"><div className="doctor-profile-main">
        <Card title={t('professional')} subtitle={t('professionalHint')} icon="steth"><dl className="doctor-details-grid">
          {[[t('specialty'),arabic?specialty.nameAr:specialty.name],[t('clinicalRank'),t(doctor.clinicalRank)],[t('academic'),doctor.academicTitle?t(doctor.academicTitle):t('none')],[t('licenseLabel'),doctor.licenseNumber||'—'],[t('branches'),user.branches.join(', ')||'—']].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          <div><dt>{t('userAccount')}</dt><dd><button className="directory-text-link" onClick={()=>setDialog({kind:'user'})}>{arabic?user.nameAr:user.name}</button></dd></div>
        </dl></Card>
        <Card title={t('bio')} icon="file"><p>{doctor.bio||t('notProvided')}</p></Card>
        <Card title={t('schedule')} subtitle={t('scheduleHint')} icon="layers"><div className="doctor-related">{[['hours','hoursHint','clock'],['visitTypes','visitTypesHint','timer'],['prices','pricesHint','tag']].map(([label,hint,icon])=><button key={label} onClick={()=>setDialog({kind:'related',title:t(label)})}><DirectoryIcon name={icon}/><span><strong>{t(label)}</strong><small>{t(hint)}</small></span><DirectoryIcon name="chevron"/></button>)}</div></Card>
      </div><Card title={t('history')}>{!doctor.history.length?<p className="directory-muted">{t('noHistory')}</p>:<ol className="doctor-history">{doctor.history.map(entry=><li key={entry.id}><strong>{t(entry.action)}</strong><small>{entry.actor} · {new Intl.DateTimeFormat(arabic?'ar-EG':'en-GB',{dateStyle:'medium',timeStyle:'short'}).format(new Date(entry.at))}</small></li>)}</ol>}</Card></div>:
        <DoctorRecordTable doctor={doctor} kind={tab} t={t} onAdd={()=>setDialog({kind:tab})} onEdit={record=>setDialog({kind:tab,record})} onDelete={record=>setDialog({kind:'delete',record})}/>}
      {dialog?.kind==='profile'&&<DoctorProfileForm directory={directory} doctor={doctor} t={t} onClose={close} onSaved={()=>saved('updated')} previewErrors={params.get('state')==='errors'}/>}
      {['education','experience'].includes(dialog?.kind)&&<DoctorRecordForm kind={dialog.kind} doctor={doctor} record={dialog.record} t={t} onClose={close} onSaved={()=>saved(dialog.kind+'Saved')}/>}
      {['status','delete'].includes(dialog?.kind)&&<DoctorConfirmation doctor={doctor} kind={tab} record={dialog.record} t={t} onClose={close} onSaved={()=>saved(dialog.kind==='delete'?tab+'Deleted':doctor.isActive?'deactivated':'reactivated')}/>}
      {['related','user'].includes(dialog?.kind)&&<DirectoryDialog title={dialog.title??t('userAccount')} onClose={close} cancelLabel={t('close')}>{dialog.kind==='user'?<p>{user.name} · {user.email}</p>:<p>{t('noLinkedData')}</p>}</DirectoryDialog>}
    </>}
  </DirectoryShell>
}
