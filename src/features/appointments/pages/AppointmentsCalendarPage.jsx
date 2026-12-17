import { useNavigate, useOutletContext, useSearchParams } from 'react-router-dom'
import { doctors, isValidDate } from '../constants/appointments'
import useAppointments from '../hooks/useAppointments'
import AppointmentsHeader from '../components/AppointmentsHeader'
import AppointmentCalendar from '../components/AppointmentCalendar'
export default function AppointmentsCalendarPage() {
  const {arabic,date,setDate,branch,setBranch}=useOutletContext()
  const {appointments,patients}=useAppointments()
  const navigate=useNavigate()
  const [params,setParams]=useSearchParams()
  const selectedDate=isValidDate(params.get('date'))?params.get('date'):date
  const selectedBranch=doctors.find(doctor=>doctor.id===params.get('doctor'))?.branch??branch
  function changeDate(value){setDate(value);setParams(current=>{const next=new URLSearchParams(current);next.delete('date');return next},{replace:true})}
  function changeBranch(value){setBranch(value);setParams(current=>{const next=new URLSearchParams(current);next.delete('doctor');return next},{replace:true})}
  return <><AppointmentsHeader view="calendar" arabic={arabic}/><AppointmentCalendar appointments={appointments} patients={patients} date={selectedDate} onDateChange={changeDate} branch={selectedBranch} onBranchChange={changeBranch} arabic={arabic} onNew={doctorId=>navigate('/clinic/appointments/new',{state:{doctorId,date:selectedDate}})}/></>
}
