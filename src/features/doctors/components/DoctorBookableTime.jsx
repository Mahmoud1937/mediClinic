import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import {assignedBranches,bookableRanges,hourLabel,localDate} from '../constants/doctorScheduleData'

export default function DoctorBookableTime({directory,doctor,t,arabic}){
  const branches=assignedBranches(directory,doctor),today=new Date(),locale=arabic?'ar-EG':'en-US'
  return <section className="directory-card"><header className="doctor-section-header"><span className="doctor-icon-tile"><DirectoryIcon name="bookableIcon"/></span><div><h2>{t('bookableTitle')}</h2><p>{t('bookableHint')}</p></div></header>
    {!branches.length?<p className="directory-alert">{t('noBranch')}</p>:<div className="doctor-bookable-days">{Array.from({length:7},(_,index)=>{const day=new Date(today);day.setDate(day.getDate()+index);const date=localDate(day)
      return <article key={date} className={index===0?'is-today':''}><small>{index===0?t('today'):new Intl.DateTimeFormat(locale,{weekday:'short'}).format(day)}</small><h3>{new Intl.DateTimeFormat(locale,{month:'short',day:'numeric'}).format(day)}</h3>{branches.map(branch=>{const {normal,extra}=bookableRanges(directory,doctor,branch,date);return <div key={branch.id}><p>{arabic?branch.nameAr||branch.name:branch.name}</p><strong>{normal.length?normal.map(([start,end])=><bdi key={start}>{hourLabel(start)}–{hourLabel(end)}</bdi>):t('noBookable')}</strong>{!!extra.length&&<p>{t('extraAvailability')}: {extra.map(([start,end])=><bdi key={start}>{hourLabel(start)}–{hourLabel(end)}</bdi>)}</p>}</div>})}</article>})}</div>}
  </section>
}
