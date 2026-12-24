import SignOutButton from '../auth/components/SignOutButton'
import { useState } from 'react'
import { Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ClinicLayout from '../../layout/ClinicLayout'
import ClinicDialog from '../../shared/components/ClinicDialog'
import { clinicNavigation } from '../../sidebar/clinicNavigation'
import { doctors, isValidDate, referenceDate } from './constants/appointments'
import useAppointmentsQuery from './hooks/useAppointmentsQuery'
import AppointmentSkeleton from './components/AppointmentSkeleton'
import QueryErrorState from '../../shared/components/QueryErrorState'
import './styles/appointments.css'

function AppointmentsWorkspace() {
  const { i18n } = useTranslation()
  const records = useAppointmentsQuery()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const arabic = i18n.language === 'ar'
  const [date,setDate] = useState(isValidDate(params.get('date')) ? params.get('date') : referenceDate)
  const [branch,setBranch] = useState(doctors.find(doctor=>doctor.id===params.get('doctor'))?.branch??'all')
  const [search,setSearch] = useState('')
  const [dialog,setDialog] = useState(null)
  const [notificationCount,setNotificationCount] = useState(3)
  function onNavigate(id) {
    if(id==='messages')return navigate('/clinic/messages')
    if(id==='patients')return navigate('/clinic/patients')
    if(id==='accounts')return navigate('/clinic/users')
    if(id==='roles')return navigate('/clinic/roles')
    if(id==='visits')return navigate('/clinic/visits')
    if(id==='doctors')return navigate('/clinic/doctors')
    if(id==='specialties')return navigate('/clinic/specialties')
    if(id==='hours')return navigate('/clinic/scheduling')
    if(id==='booking')return navigate('/clinic/online-booking')
    if(id==='visit-types')return navigate('/clinic/visit-types')
    if(id==='branches')return navigate('/clinic/branches')
    if(id==='dashboard')return navigate('/clinic/overview')
    if(id==='profile')return navigate('/clinic/profile')
    if(id==='appointments')return navigate('/clinic/appointments')
    if(id==='checklist')return navigate('/clinic/overview/setup')
    const item=clinicNavigation.flatMap(group=>group.items??[group]).find(item=>item.id===id)
    setDialog({title:arabic?item.labelAr:item.label,body:arabic?'لا توجد بيانات للعرض بعد.':'No data to display yet.'})
  }
  return <ClinicLayout activeItem="appointments" pageTitle={arabic?'المواعيد':'Appointments'} searchLabel={arabic?'ابحث عن مريض':'Search appointments'} arabic={arabic} onToggleLanguage={()=>i18n.changeLanguage(arabic?'en':'ar')} running search={search} onSearchChange={setSearch} onNavigate={onNavigate} notificationCount={notificationCount} onNotifications={()=>{setNotificationCount(0);setDialog({title:arabic?'الإشعارات':'Notifications',body:arabic?'لا توجد إشعارات جديدة.':'No new notifications.'})}} onAccount={()=>setDialog({account:true,title:arabic?'حسابي':'My account',body:'Clinic Admin · Al Noor Medical Group'})}>
    <div className="appointments-workspace"><>{records.isPending ? <AppointmentSkeleton arabic={arabic} /> : records.isError ? <QueryErrorState error={records.error} onRetry={() => records.refetch()} /> : <Outlet context={{arabic,date,setDate,branch,setBranch,search,setSearch,location}}/>}</></div>
    {dialog&&<ClinicDialog title={dialog.title} onClose={()=>setDialog(null)} closeLabel={arabic?'إغلاق':'Close'}><p>{dialog.body}</p>{dialog.account && <SignOutButton />}</ClinicDialog>}
  </ClinicLayout>
}
export default function AppointmentsScreen(){return <AppointmentsWorkspace/>}
