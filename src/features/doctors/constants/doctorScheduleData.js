import {dayNames,timeToMinutes} from '../../branches/constants/branchesData'

export const doctorDays=['sun','mon','tue','wed','thu','fri','sat']
export const doctorTabs=['profile','hours','bookable','exceptions','history']
export const scheduleHours=doctor=>(doctor.hours??[]).filter(item=>item.active).reduce((sum,item)=>sum+(timeToMinutes(item.to)-timeToMinutes(item.from))/60,0)
export const assignedBranches=(directory,doctor)=>directory.branches.filter(branch=>directory.users.find(user=>user.id===doctor.userId)?.branches.includes(branch.name))
export const dayLabel=(day,arabic)=>dayNames[day]?.[arabic?1:0]??day
export const localDate=value=>`${value.getFullYear()}-${String(value.getMonth()+1).padStart(2,'0')}-${String(value.getDate()).padStart(2,'0')}`
export const dateDay=date=>doctorDays[new Date(date+'T12:00:00').getDay()]
export const hourLabel=minutes=>`${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`
export function mergeRanges(ranges){
  const sorted=ranges.filter(([from,to])=>from<to).sort((a,b)=>a[0]-b[0]),result=[]
  for(const range of sorted){const last=result.at(-1);if(last&&range[0]<=last[1])last[1]=Math.max(last[1],range[1]);else result.push([...range])}
  return result
}
function subtract(ranges,blocked){
  return blocked.reduce((current,[start,end])=>current.flatMap(([from,to])=>end<=from||start>=to?[[from,to]]:[[from,Math.min(to,start)],[Math.max(from,end),to]].filter(([a,b])=>a<b)),ranges)
}
export function datedRange(item,date){
  if(item.end<=date+'T00:00'||item.start>=date+'T23:59:59')return null
  return [item.start.slice(0,10)<date?0:timeToMinutes(item.start.slice(11,16)),item.end.slice(0,10)>date?1440:timeToMinutes(item.end.slice(11,16))]
}
// Extra availability stays separate, as specified by the Doctor design.
export function bookableRanges(directory,doctor,branch,date){
  const user=directory.users.find(item=>item.id===doctor.userId)
  if(!doctor.isActive||!user?.isActive||!branch.isActive||!user.branches.includes(branch.name))return {normal:[],extra:[]}
  const day=dateDay(date),toRange=item=>[timeToMinutes(item.from),timeToMinutes(item.to)]
  const branchOpen=mergeRanges([...(branch.hours?.[day]??[]).filter(item=>item.active).map(toRange),...(branch.exceptions??[]).filter(item=>item.type==='extra').map(item=>datedRange(item,date)).filter(Boolean)])
  const doctorOpen=(doctor.hours??[]).filter(item=>item.branchId===branch.id&&item.day===day&&item.active).map(toRange)
  const normal=mergeRanges(doctorOpen.flatMap(([a,b])=>branchOpen.map(([c,d])=>[Math.max(a,c),Math.min(b,d)])))
  const exceptions=(doctor.exceptions??[]).filter(item=>item.branchId===branch.id)
  const blocked=[...(branch.exceptions??[]).filter(item=>item.type==='closed'),...exceptions.filter(item=>item.type!=='extra')].map(item=>datedRange(item,date)).filter(Boolean)
  const extra=exceptions.filter(item=>item.type==='extra').map(item=>datedRange(item,date)).filter(Boolean)
  return {normal:subtract(normal,blocked),extra:subtract(mergeRanges(extra.flatMap(([a,b])=>branchOpen.map(([c,d])=>[Math.max(a,c),Math.min(b,d)]))),blocked)}
}
export function doctorExceptionConflicts(records,doctor,exception,branch,now=new Date()){
  if(exception.type==='extra')return []
  const current=localDate(now)+'T'+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0')
  return records.appointments.filter(item=>{
    if(item.doctorId!==doctor.id||!['pending','confirmed'].includes(item.status))return false
    if(item.branchId&&item.branchId!==branch.id)return false
    if(item.branch&&item.branch!==branch.name)return false
    const start=item.date+'T'+item.time,end=new Date(new Date(start).getTime()+item.duration*60000)
    const finish=localDate(end)+'T'+String(end.getHours()).padStart(2,'0')+':'+String(end.getMinutes()).padStart(2,'0')
    return start>=current&&start<exception.end&&finish>exception.start
  }).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))
}
