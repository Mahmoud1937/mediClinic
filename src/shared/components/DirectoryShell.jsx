import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import ClinicLayout from '../../layout/ClinicLayout'
import ClinicDialog from './ClinicDialog'
import SignOutButton from '../../features/auth/components/SignOutButton'
import {clinicNavigation} from '../../sidebar/clinicNavigation'
import {directoryAssets,directoryNavigationAssets} from '../constants/directoryAssets'
import '../styles/directory.css'

export default function DirectoryShell({children,title,search,onSearchChange}){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar')
  const navigate=useNavigate()
  const [dialog,setDialog]=useState(null),[read,setRead]=useState(false)
  function onNavigate(id){
    const routes={visits:'/clinic/visits',dashboard:'/clinic/overview',profile:'/clinic/profile',appointments:'/clinic/appointments',checklist:'/clinic/overview/setup',doctors:'/clinic/doctors',specialties:'/clinic/specialties'}
    if(routes[id])return navigate(routes[id])
    const item=clinicNavigation.flatMap(group=>group.items??[group]).find(item=>item.id===id)
    if(item)setDialog({title:arabic?item.labelAr:item.label,body:arabic?'لا توجد بيانات للعرض بعد.':'No data to display yet.'})
  }
  return <ClinicLayout activeItem="doctors" pageTitle={title} className="directory-workspace" running arabic={arabic}
    brandMark={directoryAssets.brand} iconAssets={directoryNavigationAssets}
    onToggleLanguage={()=>i18n.changeLanguage(arabic?'en':'ar')} search={search??''} onSearchChange={onSearchChange??(()=>{})}
    onNavigate={onNavigate} notificationCount={read?0:3}
    onAccount={()=>setDialog({title:arabic?'حسابي':'My account',body:'Clinic Admin · Al Noor Medical Group',account:true})}
    onNotifications={()=>{setRead(true);setDialog({title:arabic?'الإشعارات':'Notifications',body:arabic?'لا توجد إشعارات جديدة.':'No new notifications.'})}}>
    {children}
    {dialog&&<ClinicDialog title={dialog.title} onClose={()=>setDialog(null)} closeLabel={arabic?'إغلاق':'Close'}><p>{dialog.body}</p>{dialog.account&&<SignOutButton/>}</ClinicDialog>}
  </ClinicLayout>
}
