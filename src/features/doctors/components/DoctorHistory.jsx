import DirectoryBadge from '../../../shared/components/DirectoryBadge'

export default function DoctorHistory({doctor,t,arabic}){
  return <section className="directory-card"><h2>{t('historyTitle')}</h2>{!doctor.history.length?<p className="directory-muted">{t('noHistory')}</p>:<ol className="doctor-history">{doctor.history.map(entry=><li key={entry.id}><span className="doctor-history-avatar" aria-hidden="true">{entry.actor.split(' ').slice(0,2).map(word=>word[0]).join('')}</span><div><strong>{t(entry.action)}</strong>{entry.detail&&<p className="directory-muted">{entry.detail}</p>}<small>{entry.actor} · {new Intl.DateTimeFormat(arabic?'ar-EG':'en-GB',{dateStyle:'medium',timeStyle:'short'}).format(new Date(entry.at))}</small></div><DirectoryBadge active={entry.action==='created'}>{t(entry.action==='created'?'created':'updated')}</DirectoryBadge></li>)}</ol>}</section>
}
