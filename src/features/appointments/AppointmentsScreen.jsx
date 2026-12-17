import { useState } from 'react'
import { Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ClinicLayout from '../../layout/ClinicLayout'
import ClinicDialog from '../../shared/components/ClinicDialog'
import { clinicNavigation } from '../../sidebar/clinicNavigation'
import { doctors, isValidDate, referenceDate } from './constants/appointments'
import AppointmentsProvider from './context/AppointmentsProvider'
import './styles/appointments.css'

function AppointmentsWorkspace() {
  const { i18n } = useTranslation()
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
    if(id==='dashboard')return navigate('/clinic/overview')
    if(id==='appointments')return navigate('/clinic/appointments')
    if(id==='checklist')return navigate('/clinic/overview/setup')
    const item=clinicNavigation.flatMap(group=>group.items??[group]).find(item=>item.id===id)
    setDialog({title:arabic?item.labelAr:item.label,body:arabic?'لا توجد بيانات للعرض بعد.':'No data to display yet.'})
  }
  return <ClinicLayout activeItem="appointments" pageTitle={arabic?'المواعيد':'Appointments'} searchLabel={arabic?'ابحث عن مريض':'Search appointments'} arabic={arabic} onToggleLanguage={()=>i18n.changeLanguage(arabic?'en':'ar')} running search={search} onSearchChange={setSearch} onNavigate={onNavigate} notificationCount={notificationCount} onNotifications={()=>{setNotificationCount(0);setDialog({title:arabic?'الإشعارات':'Notifications',body:arabic?'لا توجد إشعارات جديدة.':'No new notifications.'})}} onAccount={()=>setDialog({title:arabic?'حسابي':'My account',body:'Clinic Admin · Al Noor Medical Group'})}>
    <div className="appointments-workspace"><Outlet context={{arabic,date,setDate,branch,setBranch,search,setSearch,location}}/></div>
    {dialog&&<ClinicDialog title={dialog.title} onClose={()=>setDialog(null)} closeLabel={arabic?'إغلاق':'Close'}><p>{dialog.body}</p></ClinicDialog>}
  </ClinicLayout>
}
export default function AppointmentsScreen(){return <AppointmentsProvider><AppointmentsWorkspace/></AppointmentsProvider>}
