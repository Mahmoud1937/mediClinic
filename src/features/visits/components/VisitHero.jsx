import ClinicButton from '../../../shared/components/ClinicButton'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {doctors,initials} from '../../appointments/constants/appointments'
import {displayTime} from '../constants/visits'
import VisitIcon from './VisitIcon'
import VisitStatusBadge from './VisitStatusBadge'

import {clinicalTabs} from '../constants/visits'
export default function VisitHero({visit,patient,t,arabic,tab,onTab,onStart,onComplete,onCancel,busy}){
  const doctor=doctors.find(item=>item.id===visit.doctorId)
  return <section className="visit-hero"><div className="visit-hero-banner"/><div className="visit-hero-body"><span className="visit-profile-avatar">{initials(patient.name)}</span><div className="visit-hero-copy">
    <div><h1>{patient.name}</h1><VisitStatusBadge status={visit.status} t={t}/></div>
    <p>{patient.mrn}{patient.age?' · '+patient.age+(arabic?' سنة':' y'):''}{patient.gender?' · '+patient.gender:''} · {t(visit.visitType)}</p>
    <div className="visit-hero-meta"><span><VisitIcon name="doctor"/>{doctor?.name}</span><span><VisitIcon name="branch"/>{visit.branch}</span><span><VisitIcon name="calendar"/>{t(visit.appointmentId?'booked':'walkInLabel')} {visit.scheduledAt?displayTime(visit.scheduledAt,arabic):displayTime(visit.checkedInAt,arabic)}</span><span><VisitIcon name="wallet"/>{visit.payer}</span></div>
  </div><PermissionGuard permission={PERMISSIONS.visitsUpdate}><div className="visit-hero-actions">
    {visit.status==='Waiting'?<><ClinicButton variant="primary" size="medium" onClick={onStart} disabled={busy}><VisitIcon name="startHero"/>{t('start')}</ClinicButton><ClinicButton size="medium" onClick={onCancel} disabled={busy}>{t('cancelVisit')}</ClinicButton></>:
      visit.status==='InProgress'?<ClinicButton variant="primary" size="medium" onClick={onComplete} disabled={busy}><VisitIcon name="complete"/>{t('complete')}</ClinicButton>:null}
  </div></PermissionGuard></div>
    <div className="visit-medical-flags">{visit.allergies.length?visit.allergies.map(allergy=><span className="visit-small-tag visit-tone-crit" key={allergy}><VisitIcon name="alert"/>{t('allergy')} {allergy}</span>):<span className="visit-small-tag visit-tone-neutral">{t('noAllergies')}</span>}
      {visit.conditions.slice(0,1).map(condition=><span className="visit-small-tag visit-tone-neutral" key={condition}>{condition}</span>)}</div>
    <nav className="visit-clinical-tabs" aria-label={t('summary')}>{clinicalTabs.map(key=><button type="button" key={key} onClick={()=>onTab(key)} aria-current={tab===key?'page':undefined}>{t(key)}{!['summary','consents','treatmentPlans'].includes(key)&&<span>{visit.clinical[key]?.length??0}</span>}</button>)}</nav>
  </section>
}
