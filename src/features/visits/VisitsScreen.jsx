import {useState} from 'react'
import {Outlet,useNavigate} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import ClinicLayout from '../../layout/ClinicLayout'
import ClinicDialog from '../../shared/components/ClinicDialog'
import QueryErrorState from '../../shared/components/QueryErrorState'
import SignOutButton from '../auth/components/SignOutButton'
import {clinicNavigation} from '../../sidebar/clinicNavigation'
import {referenceDate} from '../appointments/constants/appointments'
import {visitAssets} from './constants/visitAssets'
import {visitText} from './constants/visitsCopy'
import useVisitsQuery from './hooks/useVisitsQuery'
import '../../shared/styles/directory.css'
import './styles/visits.css'

export default function VisitsScreen(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=visitText(arabic),navigate=useNavigate()
  const records=useVisitsQuery()
  const [search,setSearch]=useState(''),[date,setDate]=useState(referenceDate),[doctorId,setDoctorId]=useState('all'),[dialog,setDialog]=useState(null),[read,setRead]=useState(false)
  function onNavigate(id){
    const routes={messages:'/clinic/messages',patients:'/clinic/patients',branches:'/clinic/branches',accounts:'/clinic/users',roles:'/clinic/roles',dashboard:'/clinic/overview',profile:'/clinic/profile',appointments:'/clinic/appointments',visits:'/clinic/visits',doctors:'/clinic/doctors',specialties:'/clinic/specialties',hours:'/clinic/scheduling','visit-types':'/clinic/visit-types',booking:'/clinic/online-booking',checklist:'/clinic/overview/setup'}
    if(routes[id])return navigate(routes[id])
    const item=clinicNavigation.flatMap(group=>group.items??[group]).find(item=>item.id===id)
    if(item)setDialog({title:arabic?item.labelAr:item.label,body:t('noRecords')})
  }
  return <ClinicLayout activeItem="visits" pageTitle={t('visits')} className="visits-workspace" running arabic={arabic}
    iconAssets={{visits:visitAssets.activeNav}} brandMark={visitAssets.brand}
    onToggleLanguage={()=>i18n.changeLanguage(arabic?'en':'ar')} search={search} onSearchChange={setSearch} onNavigate={onNavigate}
    notificationCount={read?0:3} onNotifications={()=>{setRead(true);setDialog({title:arabic?'الإشعارات':'Notifications',body:t('noRecords')})}}
    onAccount={()=>setDialog({title:arabic?'حسابي':'My account',body:'Clinic Admin · Al Noor Medical Group',account:true})}>
    {records.isPending?<p role="status">{t('loading')}</p>:records.isError?<QueryErrorState error={records.error} onRetry={()=>records.refetch()}/>:<Outlet context={{arabic,t,records:records.data,search,setSearch,date,setDate,doctorId,setDoctorId}}/>}
    {dialog&&<ClinicDialog title={dialog.title} onClose={()=>setDialog(null)} closeLabel={t('close')}><p>{dialog.body}</p>{dialog.account&&<SignOutButton/>}</ClinicDialog>}
  </ClinicLayout>
}
