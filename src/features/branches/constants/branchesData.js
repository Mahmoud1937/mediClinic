import {branches as staffBranches} from '../../staff/constants/staffData'
import {doctors as appointmentDoctors,referenceDate} from '../../appointments/constants/appointments'

export const dayKeys=['sat','sun','mon','tue','wed','thu','fri']
export const dayNames={sat:['Saturday','السبت'],sun:['Sunday','الأحد'],mon:['Monday','الإثنين'],tue:['Tuesday','الثلاثاء'],wed:['Wednesday','الأربعاء'],thu:['Thursday','الخميس'],fri:['Friday','الجمعة']}
export const dayShort={sat:['Sat','السبت'],sun:['Sun','الأحد'],mon:['Mon','الإثنين'],tue:['Tue','الثلاثاء'],wed:['Wed','الأربعاء'],thu:['Thu','الخميس'],fri:['Fri','الجمعة']}
const jsDay=['sun','mon','tue','wed','thu','fri','sat']
export const todayKey=()=>jsDay[new Date(referenceDate+'T12:00:00').getDay()]
export const activeStatuses=['pending','confirmed','reschedule']

const range=(from,to,active=true,id)=>({id:id??crypto.randomUUID(),from,to,active})
const emptyHours=()=>Object.fromEntries(dayKeys.map(key=>[key,[]]))
const seed={
  Downtown:{id:'downtown',address:'12 Tahrir St, Cairo',phone:'+20 2 2555 1234',createdAt:'2025-01-08T11:10:00.000Z',hours:()=>({...emptyHours(),sat:[range('10:00','16:00')],sun:[range('09:00','13:00'),range('16:00','21:00')],mon:[range('09:00','21:00')],tue:[range('09:00','21:00')],wed:[range('09:00','21:00')],thu:[range('09:00','15:00'),range('15:00','18:00',false)]}),
    exceptions:()=>[{id:crypto.randomUUID(),type:'closed',reason:'Christmas',start:'2026-12-25T09:00',end:'2026-12-25T17:00'},{id:crypto.randomUUID(),type:'extra',reason:'Saturday evening clinic',start:'2026-12-26T18:00',end:'2026-12-26T21:00'}]},
  Northgate:{id:'northgate',address:'Arkan Plaza, Sheikh Zayed',phone:'',createdAt:'2025-03-02T10:00:00.000Z',hours:emptyHours,exceptions:()=>[]},
  Riverside:{id:'riverside',address:'Corniche El Nil, Maadi',phone:'+20 2 2378 9900',createdAt:'2025-05-14T09:30:00.000Z',hours:()=>({...emptyHours(),sat:[range('10:00','16:00')],sun:[range('09:00','17:00')],mon:[range('09:00','17:00')],tue:[range('09:00','17:00')],wed:[range('09:00','17:00')]}),exceptions:()=>[]},
  'Old Town':{id:'old-town',address:'8 Al Muizz St, Islamic Cairo',phone:'+20 2 2510 4410',createdAt:'2024-09-20T09:00:00.000Z',hours:emptyHours,exceptions:()=>[]},
}

// Branch records live in the clinic directory so users, doctors and appointments keep using the branch name as their link.
export function hydrateBranches(directory){
  if(directory.branchesVersion)return directory
  directory.branches=staffBranches.map(base=>{const extra=seed[base.name]??{id:crypto.randomUUID(),address:'',phone:'',createdAt:new Date().toISOString(),hours:emptyHours,exceptions:()=>[]}
    return {id:extra.id,name:base.name,address:extra.address,phone:extra.phone,isActive:base.isActive,managerId:base.managerId??null,createdAt:extra.createdAt,hours:extra.hours(),exceptions:extra.exceptions(),
      history:[{id:crypto.randomUUID(),action:'hCreated',values:{name:base.name},at:extra.createdAt,actor:'Clinic Admin'}]}})
  directory.branchesVersion=1
  return directory
}
// The staff feature reads this shared list synchronously, so keep it in step with the directory.
export function syncStaffBranches(directory){
  if(!Array.isArray(directory.branches))return
  staffBranches.splice(0,staffBranches.length,...directory.branches.map(({name,isActive,managerId})=>({name,isActive,...(managerId?{managerId}:{})})))
}

export const timeToMinutes=value=>{const [h,m]=value.split(':').map(Number);return h*60+m}
export const rangeLabel=item=>item.from+'–'+item.to
export const rangesOverlap=(a,b)=>timeToMinutes(a.from)<timeToMinutes(b.to)&&timeToMinutes(b.from)<timeToMinutes(a.to)
export const openDays=branch=>dayKeys.filter(key=>branch.hours[key].some(item=>item.active)).length
export const hoursSummary=(branch,t)=>{const n=openDays(branch);return n===1?t('dayWeek'):t('daysWeek',{n})}
export const branchStaff=(directory,branch)=>directory.users.filter(user=>user.branches.includes(branch.name))
export const branchDoctorCount=(directory,branch)=>directory.doctors.filter(doctor=>directory.users.find(user=>user.id===doctor.userId)?.branches.includes(branch.name)).length
export const managerOf=(directory,branch)=>directory.users.find(user=>user.id===branch.managerId)
export const managerCandidates=(directory,branch)=>branchStaff(directory,branch).filter(user=>user.isActive)
export const initialsOf=name=>name.replace(/^(Dr\.\s*|د\.\s*)/,'').split(' ').slice(0,2).map(word=>word[0]).join('').toUpperCase()
export const userDisplay=(user,arabic)=>user?(arabic?user.nameAr||user.name:user.name):''

export const branchDoctorIds=branch=>appointmentDoctors.filter(doctor=>doctor.branch===branch.name).map(doctor=>doctor.id)
export const doctorName=id=>appointmentDoctors.find(doctor=>doctor.id===id)?.name??id
export function branchAppointments(records,branch){
  const ids=branchDoctorIds(branch)
  return records.appointments.filter(item=>ids.includes(item.doctorId)&&activeStatuses.includes(item.status)&&item.date>=referenceDate).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))
}
export function exceptionConflicts(records,branch,exception){
  if(exception.type!=='closed')return []
  return branchAppointments(records,branch).filter(item=>{const at=item.date+'T'+item.time;return item.status!=='reschedule'&&at>=exception.start&&at<exception.end})
}
// Groups appointments per doctor for the impact tables shown before a branch is deactivated or an exception is saved.
export function impactRows(appointments){
  const groups=new Map()
  for(const item of appointments){const group=groups.get(item.doctorId)??[];group.push(item);groups.set(item.doctorId,group)}
  return [...groups].map(([doctorId,items])=>({doctorId,count:items.length,earliest:items[0],latest:items.at(-1)}))
}
export const dateTimeParts=value=>({date:value.slice(0,10),time:value.slice(11,16)})
export function formatDateTime(value,arabic){
  if(!value)return '—'
  return new Intl.DateTimeFormat(arabic?'ar-EG':'en-US',{month:'short',day:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(value))
}
export const formatDate=(value,arabic)=>value?new Intl.DateTimeFormat(arabic?'ar-EG':'en-US',{month:'short',day:'numeric',year:'numeric'}).format(new Date(value)):'—'
export const formatShort=(date,time,arabic)=>new Intl.DateTimeFormat(arabic?'ar-EG':'en-US',{month:'short',day:'numeric'}).format(new Date(date+'T12:00:00'))+', '+time
