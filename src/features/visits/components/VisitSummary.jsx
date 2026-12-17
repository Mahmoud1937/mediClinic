import {displayTime,elapsedMinutes} from '../constants/visits'
import VisitIcon from './VisitIcon'
import ClinicAvatar from '../../../shared/components/ClinicAvatar'

export function VisitSection({title,subtitle,icon,children,className=''}){
  return <section className={'visit-section '+className}><header>{icon&&<span className="visit-section-icon"><VisitIcon name={icon}/></span>}<div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div></header>{children}</section>
}
export function VisitHistory({visit,t,arabic}){
  return <VisitSection title={t('history')} subtitle={t('historyHint')} icon="history"><ol className="visit-history">{visit.history.map(entry=><li key={entry.id}><ClinicAvatar initials={entry.actor?.split(' ').slice(0,2).map(x=>x[0]).join('')??'CA'} size="small"/><div><p>{t(entry.action)}</p><small>{entry.actor} · {new Intl.DateTimeFormat(arabic?'ar-EG':'en-GB',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(entry.at))}</small></div></li>)}</ol></VisitSection>
}
export default function VisitSummary({visit,t,arabic}){
  const steps=[['booked',visit.scheduledAt,'stepBooked'],['arrived',visit.checkedInAt,'stepArrived'],['started',visit.startedAt,'stepStarted'],['completed',visit.status==='Completed'?visit.endedAt:null,'stepCompleted']]
  const dateTime=value=>value?new Intl.DateTimeFormat(arabic?'ar-EG':'en-US',{weekday:'short',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(value)):t('notProvided')
  const minutes=value=>value===null?t('notProvided'):value+' '+t('min')
  return <VisitSection title={t('thisVisit')} subtitle={t('thisVisitHint')} icon="activity">
    <ol className="visit-timeline">{steps.map(([label,value,icon])=><li key={label} className={value?'is-done':''}><span className="visit-step-icon"><VisitIcon name={icon}/></span><strong>{t(label)}</strong><small>{displayTime(value,arabic)}</small></li>)}</ol>
    <dl className="visit-summary-grid">{[
      [t('appointment'),visit.scheduledAt?dateTime(visit.scheduledAt):t('walkInLabel')],[t('checkedIn'),dateTime(visit.checkedInAt)],
      [t('waited'),minutes(elapsedMinutes(visit.checkedInAt,visit.startedAt))],[t('timeDoctor'),minutes(elapsedMinutes(visit.startedAt,visit.status==='Completed'?visit.endedAt:null))],
      [t('payer'),visit.payer],[t('followsVisit'),visit.previous?.[0]?visit.previous[0].date+' · '+t(visit.previous[0].visitType):t('notProvided')],
    ].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </VisitSection>
}
