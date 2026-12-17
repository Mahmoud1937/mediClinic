import { useState } from 'react'
import { useNavigate, useOutletContext, useSearchParams } from 'react-router-dom'
import { referenceDate } from '../constants/appointments'
import useAppointments from '../hooks/useAppointments'
import AppointmentStats from '../components/AppointmentStats'
import AppointmentAlert from '../components/AppointmentAlert'
import AppointmentFilters from '../components/AppointmentFilters'
import AppointmentTable from '../components/AppointmentTable'
import AppointmentEmptyState from '../components/AppointmentEmptyState'
import AppointmentSkeleton from '../components/AppointmentSkeleton'
import AppointmentsHeader from '../components/AppointmentsHeader'
import NewAppointmentDialog from '../components/NewAppointmentDialog'

export default function AppointmentsListPage({ booking = false, register = false }) {
  const { arabic, date, setDate, search, setSearch } = useOutletContext()
  const { appointments, patients } = useAppointments()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [filters,setFilters] = useState({status:params.get('status')??'all',doctor:'all',source:'all',range:'day',page:1})
  const [sort,setSort] = useState('none')
  const forced=params.get('state')
  const dayAppointments = appointments.filter(item => filters.range==='all' || item.date===date)
  const matching = ['empty','no-matches'].includes(forced) ? [] : dayAppointments.filter(item => {
    const patient=patients.find(patient=>patient.id===item.patientId)
    return (filters.doctor==='all'||item.doctorId===filters.doctor)&&(filters.source==='all'||item.source===filters.source)&&`${patient.name} ${patient.mrn} ${patient.phone}`.toLowerCase().includes(search.toLowerCase())
  })
  const counts = Object.fromEntries(['all','pending','confirmed','reschedule','cancelled','noshow','completed'].map(status=>[status,status==='all'?matching.length:matching.filter(item=>item.status===status).length]))
  const filtered = matching.filter(item => filters.status==='all'||item.status===filters.status)
  if(sort!=='none')filtered.sort((a,b)=>(`${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))*(sort==='asc'?1:-1))
  const page=Math.min(filters.page,Math.max(1,Math.ceil(filtered.length/8)))
  const clear=()=>{setFilters({status:'all',doctor:'all',source:'all',range:'day',page:1});setSearch('');setDate(referenceDate);navigate('/clinic/appointments')}
  function change(next) {setFilters(next);setSearch(next.search);setDate(next.date)}
  if(forced==='loading')return <><div className="clinic-page-header"><h1>{arabic?'المواعيد':'Appointments'}</h1></div><AppointmentSkeleton arabic={arabic}/></>
  return <><AppointmentsHeader view="list" arabic={arabic} />{!!filtered.length&&<AppointmentStats appointments={dayAppointments} arabic={arabic} />}
    {!!filtered.length&&counts.pending>0&&<AppointmentAlert title={arabic?`${counts.pending} طلبات إلكترونية بانتظار الموافقة.`:`${counts.pending} online requests waiting for approval.`} onClick={()=>setFilters({...filters,status:'pending',page:1})}>{arabic?'راجع الحجوزات الإلكترونية للموافقة عليها أو رفضها.':'Review online bookings to approve or reject them.'}</AppointmentAlert>}
    {!!filtered.length&&counts.reschedule>0&&<AppointmentAlert tone="warn" title={arabic?`${counts.reschedule} مواعيد تحتاج إعادة جدولة.`:`${counts.reschedule} appointments need rescheduling.`} onClick={()=>setFilters({...filters,status:'reschedule',page:1})}>{arabic?'يوجد تعارض مع استثناء بالجدول. اختر وقتًا جديدًا أو ألغ الموعد.':'A schedule exception now overlaps them. Pick a new time or cancel.'}</AppointmentAlert>}
    <AppointmentFilters filters={{...filters,search,date}} onChange={change} counts={counts} arabic={arabic} />
    {forced==='empty'||!dayAppointments.length?<AppointmentEmptyState arabic={arabic} onAction={()=>navigate('/clinic/appointments/new')}/>:!filtered.length?<AppointmentEmptyState type="search" arabic={arabic} onAction={clear}/>:<AppointmentTable rows={filtered.slice((page-1)*8,page*8)} patients={patients} total={filtered.length} page={page} onPageChange={page=>setFilters({...filters,page})} sort={sort} onSort={()=>{setSort(sort==='asc'?'desc':'asc');setFilters({...filters,page:1})}} arabic={arabic}/>}
    {booking&&<NewAppointmentDialog key={register?'register':'find'} register={register}/>}
  </>
}
