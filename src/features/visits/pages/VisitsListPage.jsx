import {useState} from 'react'
import {Link,useLocation,useNavigate,useOutletContext,useSearchParams} from 'react-router-dom'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import {doctors,referenceDate} from '../../appointments/constants/appointments'
import {displayTime,localDay,elapsedMinutes,queueNow,visitStatuses} from '../constants/visits'
import VisitsHeader from '../components/VisitsHeader'
import VisitIcon from '../components/VisitIcon'
import VisitCard from '../components/VisitCard'
import VisitTable from '../components/VisitTable'
import VisitArrivalDialog from '../components/VisitArrivalDialog'
import VisitActionDialog from '../components/VisitActionDialog'
import useVisitMutation from '../hooks/useVisitMutation'
import {transitionVisit} from '../services/visitsService'

export default function VisitsListPage(){
  const {arabic,t,records,search,setSearch,date,setDate,doctorId,setDoctorId}=useOutletContext()
  const location=useLocation(),navigate=useNavigate(),[params]=useSearchParams()
  const all=location.pathname!=='/clinic/visits'
  const [status,setStatus]=useState(params.get('status')??'all'),[page,setPage]=useState(1),[descending,setDescending]=useState(true),[dialog,setDialog]=useState(null)
  const mutation=useVisitMutation(transitionVisit,{notify:true})
  const forcedEmpty=params.get('state')==='empty'
  const list=forcedEmpty?[]:records.visits.filter(visit=>{
    const patient=records.patients.find(item=>item.id===visit.patientId)
    return (date==='all'||localDay(visit.checkedInAt)===date)&&(doctorId==='all'||visit.doctorId===doctorId)&&(patient.name+' '+patient.mrn).toLowerCase().includes(search.toLowerCase())
  })
  const counts=Object.fromEntries(['all',...visitStatuses].map(value=>[value,value==='all'?list.length:list.filter(visit=>visit.status===value).length]))
  const rows=list.filter(visit=>status==='all'||visit.status===status).sort((a,b)=>(new Date(a.checkedInAt)-new Date(b.checkedInAt))*(descending?-1:1))
  const pages=Math.max(1,Math.ceil(rows.length/8)),currentPage=Math.min(page,pages)
  const now=queueNow(date==='all'?referenceDate:date)
  const arriving=forcedEmpty?[]:records.appointments.filter(item=>item.date===(date==='all'?referenceDate:date)&&item.status==='confirmed'&&!item.visit&&!records.visits.some(visit=>visit.appointmentId===item.id)&&(doctorId==='all'||item.doctorId===doctorId)&&
    records.patients.find(patient=>patient.id===item.patientId)?.name.toLowerCase().includes(search.toLowerCase())).sort((a,b)=>a.time.localeCompare(b.time))
  const waiting=list.filter(visit=>visit.status==='Waiting').sort((a,b)=>Number(a.lateMinutes>15)-Number(b.lateMinutes>15)||a.checkedInAt.localeCompare(b.checkedInAt))
  const progress=list.filter(visit=>visit.status==='InProgress'),completed=records.visits.filter(visit=>visit.status==='Completed'&&visit.endedAt&&(date==='all'||localDay(visit.endedAt)===date)&&(doctorId==='all'||visit.doctorId===doctorId)&&records.patients.find(patient=>patient.id===visit.patientId)?.name.toLowerCase().includes(search.toLowerCase()))
  const average=waiting.length?Math.round(waiting.reduce((total,visit)=>total+elapsedMinutes(visit.checkedInAt,now),0)/waiting.length):0
  const clear=()=>{setSearch('');setDate(referenceDate);setDoctorId('all');setStatus('all');setPage(1);navigate(all?'/clinic/visits/all':'/clinic/visits')}
  const openVisit=visit=>{setDate(localDay(visit.checkedInAt));setDialog(null);navigate('/clinic/visits/'+visit.id)}
  const doctorOptions=[{value:'all',label:t('allDoctors')},...doctors.map(item=>({value:item.id,label:item.name}))]
  return <>
    <VisitsHeader t={t} all={all}/>
    {all?<>
      <section className="visit-filter-panel"><div className="visit-status-tabs">{['all',...visitStatuses].map(value=><button key={value} type="button" className={value===status?'is-active':''} onClick={()=>{setStatus(value);setPage(1)}}>{t(value)}<span>{counts[value]}</span></button>)}</div>
        <div className="visit-list-filters"><label className="visit-search"><VisitIcon name="search"/><input value={search} onChange={event=>{setSearch(event.target.value);setPage(1)}} placeholder={t('search')} aria-label={t('search')}/></label>
          <input className="visit-date-input" type="date" value={date==='all'?'':date} aria-label={t('today')} onChange={event=>{setDate(event.target.value||'all');setPage(1)}}/>
          <div className="visit-select"><ClinicSelect value={doctorId} onChange={event=>{setDoctorId(event.target.value);setPage(1)}} aria-label={t('doctor')} options={doctorOptions} indicator={<VisitIcon name="down"/>}/></div>
        </div>
      </section>
      {!rows.length?<section className="visit-empty"><VisitIcon name="empty"/><h2>{t(!list.length&&!search?'emptyVisits':'noMatches')}</h2><p>{t('emptyVisitsHint')}</p><ClinicButton onClick={clear}>{t('clear')}</ClinicButton></section>:
        <section className="visit-table-panel"><VisitTable rows={rows.slice((currentPage-1)*8,currentPage*8)} patients={records.patients} t={t} arabic={arabic} onSort={()=>setDescending(value=>!value)}/>
          <footer className="visit-pagination"><span>{(currentPage-1)*8+1}–{Math.min(currentPage*8,rows.length)} / {rows.length}</span><nav aria-label={t('allVisits')}><ClinicButton disabled={currentPage===1} onClick={()=>setPage(currentPage-1)}>‹</ClinicButton>{Array.from({length:pages},(_,index)=><ClinicButton key={index} variant={currentPage===index+1?'primary':'ghost'} aria-current={currentPage===index+1?'page':undefined} onClick={()=>setPage(index+1)}>{index+1}</ClinicButton>)}<ClinicButton disabled={currentPage===pages} onClick={()=>setPage(currentPage+1)}>›</ClinicButton></nav></footer>
        </section>}
    </>:<>
      <div className="visit-stats">{[
        [t('arriving'),arriving.length,arriving.filter(item=>elapsedMinutes(item.date+'T'+item.time+':00',now)>15).length+' '+t('pastGrace'),'statArriving'],
        [t('Waiting'),waiting.length,t('averageWait')+' '+average+' '+t('min'),'statWaiting'],
        [t('InProgress'),progress.length,t('withDoctor'),'statProgress'],
        [t('completedToday'),completed.length,list.filter(visit=>visit.status!=='Cancelled').length+' '+t('checkedToday'),'statCompleted'],
      ].map(([label,value,hint,icon])=><section className="visit-stat" key={label}><div><VisitIcon name={icon}/>{label}</div><strong>{value}</strong><small>{hint}</small></section>)}</div>
      <section className="visit-board-panel"><header><p><VisitIcon name="info"/>{t('lateRule')}</p><div className="visit-select"><ClinicSelect value={doctorId} onChange={event=>setDoctorId(event.target.value)} options={doctorOptions} aria-label={t('doctor')} indicator={<VisitIcon name="down"/>}/></div></header>
        {!arriving.length&&!waiting.length&&!progress.length?<div className="visit-empty"><VisitIcon name="empty"/><h2>{t('emptyWaiting')}</h2><p>{t('emptyWaitingHint')}</p><Link className="clinic-button" to="/clinic/visits/all">{t('allVisits')}</Link></div>:
        <div className="visit-board">{[['arriving',arriving],['Waiting',waiting],['InProgress',progress]].map(([kind,items])=><section className="visit-board-column" key={kind}><h2>{t(kind)}<span>{items.length}</span></h2><div className="visit-board-cards">{items.map(item=><VisitCard key={item.id} {...(kind==='arriving'?{appointment:item}:{visit:item})} patients={records.patients} t={t} arabic={arabic} now={now}
          onCheckIn={appointment=>setDialog({kind:'checkIn',appointment})} onStart={visit=>{if(!mutation.isPending)mutation.mutate({id:visit.id,action:'start'})}} onCancel={visit=>setDialog({kind:'cancel',visit})}/>)}</div></section>)}</div>}
      </section>
      <section className="visit-completed-panel"><header><h2>{t('completedToday')} <span>{completed.length}</span></h2><Link to="/clinic/visits/all?status=Completed">{t('allVisits')}</Link></header>
        {!!completed.length&&<VisitTable rows={completed.slice(0,4)} patients={records.patients} t={t} arabic={arabic} completed/>}
      </section>
    </>}
    {dialog?.kind==='checkIn'&&<VisitArrivalDialog key={dialog.appointment.id} appointment={dialog.appointment} records={records} t={t} onClose={()=>setDialog(null)} onSaved={openVisit}/>}
    {dialog?.kind==='cancel'&&<VisitActionDialog visit={dialog.visit} action="cancel" t={t} onClose={()=>setDialog(null)} onSaved={()=>setDialog(null)}/>}
    <span className="visit-sr-only">{displayTime(now,arabic)}</span>
  </>
}
