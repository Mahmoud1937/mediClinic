import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import ClinicButton from '../../../shared/components/ClinicButton'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {doctorDays,assignedBranches,dayLabel,hourLabel} from '../constants/doctorScheduleData'
import {timeToMinutes} from '../../branches/constants/branchesData'

const position=(range,start,end)=>({left:((Math.max(start,timeToMinutes(range.from))-start)/(end-start))*100+'%',width:Math.max(0,(Math.min(end,timeToMinutes(range.to))-Math.max(start,timeToMinutes(range.from)))/(end-start))*100+'%'})
export default function DoctorWeeklyHours({directory,doctor,t,arabic,onAdd,onEdit,onDelete}){
  const branches=assignedBranches(directory,doctor)
  return <div className="doctor-schedule-stack">{!branches.length?<div className="directory-alert">{t('noBranch')}</div>:branches.map(branch=>{
    const records=(doctor.hours??[]).filter(item=>item.branchId===branch.id)
    const hours=records.filter(item=>item.active).reduce((sum,item)=>sum+(timeToMinutes(item.to)-timeToMinutes(item.from))/60,0)
    const times=[...records,...Object.values(branch.hours??{}).flat()].flatMap(range=>[timeToMinutes(range.from),timeToMinutes(range.to)])
    const start=Math.floor(Math.min(360,...times)/180)*180,end=Math.ceil(Math.max(1380,...times)/60)*60
    return <section className="directory-card doctor-hours-card" key={branch.id}><header className="doctor-section-header"><span className="doctor-icon-tile"><DirectoryIcon name="schedulePin"/></span><div><h2>{arabic?branch.nameAr||branch.name:branch.name}</h2><p>{t('hours')} · {hours} {t('weekHours')}. {t('hoursHint')}</p></div></header>
      {!branch.isActive&&<p className="directory-alert directory-inactive-alert">{t('inactive')}</p>}
      <div className="doctor-hours-scroll"><div className="doctor-hours-grid"><div className="doctor-hours-axis"><span/><div dir="ltr">{Array.from({length:Math.floor((end-start)/180)+1},(_,i)=>start+i*180).map(minute=><span style={{left:((minute-start)/(end-start))*100+'%'}} key={minute}>{hourLabel(minute)}</span>)}</div><span/></div>
        {doctorDays.map(day=>{const ranges=records.filter(item=>item.day===day),open=(branch.hours?.[day]??[]).filter(item=>item.active)
          return <div className="doctor-hours-row" key={day}><strong>{dayLabel(day,arabic)}</strong><div className="doctor-hours-track" dir="ltr" aria-label={dayLabel(day,arabic)}>
            {open.map(range=><span className="doctor-branch-band" style={position(range,start,end)} key={range.id}/>)}
            {ranges.map(range=><span key={range.id} className={`doctor-hours-band${!range.active?' is-inactive':' is-outside'}`} style={position(range,start,end)} title={`${range.from}–${range.to}`}>
              {range.active&&open.map(item=>{const from=Math.max(timeToMinutes(range.from),timeToMinutes(item.from)),to=Math.min(timeToMinutes(range.to),timeToMinutes(item.to)),duration=timeToMinutes(range.to)-timeToMinutes(range.from);return from<to?<i className="doctor-hours-inside" key={item.id} style={{left:((from-timeToMinutes(range.from))/duration)*100+'%',width:((to-from)/duration)*100+'%'}}/>:null})}<bdi>{range.from}–{range.to}</bdi>
            </span>)}
          </div><div className="doctor-hours-actions">{!ranges.length&&<span className="directory-muted">{t('notWorking')}</span>}{ranges.map(range=><span className="doctor-range-pill" key={range.id}><bdi>{range.from}–{range.to}</bdi><PermissionGuard permission={PERMISSIONS.doctorsUpdate}>{branch.isActive&&<><button type="button" aria-label={t('editHours')+' '+dayLabel(day,arabic)} onClick={()=>onEdit(range)}><DirectoryIcon name="scheduleEdit"/></button><button type="button" aria-label={t('deleteHours')+' '+dayLabel(day,arabic)} onClick={()=>onDelete(range)}><DirectoryIcon name="scheduleDelete"/></button></>}</PermissionGuard></span>)}<PermissionGuard permission={PERMISSIONS.doctorsUpdate}>{branch.isActive&&<button type="button" className="directory-icon-button" aria-label={t('addHours')+' '+dayLabel(day,arabic)} onClick={()=>onAdd(branch.id,day)}><DirectoryIcon name="scheduleAdd"/></button>}</PermissionGuard></div></div>})}
      </div></div><div className="doctor-hours-legend">{['doctorHours','branchOpen','outsideHours','inactive'].map(key=><span key={key}><i className={'doctor-legend-'+key}/>{t(key)}</span>)}</div>
      {!records.length&&branch.isActive&&<PermissionGuard permission={PERMISSIONS.doctorsUpdate}><ClinicButton onClick={()=>onAdd(branch.id)}>{t('addHours')}</ClinicButton></PermissionGuard>}
    </section>})}</div>
}
