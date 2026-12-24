import SignOutButton from '../../auth/components/SignOutButton'
import { useState } from 'react'
import { useLocation, useMatches, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ClinicLayout from '../../../layout/ClinicLayout'
import ClinicDialog from '../../../shared/components/ClinicDialog'
import { clinicNavigation } from '../../../sidebar/clinicNavigation'
import SetupCard from '../components/SetupCard'
import OverviewNavigation from '../components/OverviewNavigation'
import { setupPresets } from '../constants/setupSteps'

export default function ClinicOverviewPage() {
  const { i18n } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const variant = useMatches().at(-1)?.handle?.setupVariant ?? 'new'
  const arabic = i18n.language === 'ar'
  const [search, setSearch] = useState('')
  const [dialog, setDialog] = useState(null)
  const [notificationsRead, setNotificationsRead] = useState(false)
  const completedIds = location.state?.completedIds ?? setupPresets[variant]
  const selectStep = step => step.id === 'doctors' ? navigate('/clinic/doctors') : step.id === 'specialties' ? navigate('/clinic/specialties') : step.id === 'profile' ? navigate('/clinic/profile') : step.id === 'branch' ? navigate('/clinic/branches') : setDialog({ title: arabic ? step.titleAr : step.title, body: arabic ? step.descriptionAr : step.description })
  const openChecklist = () => navigate('/clinic/overview/setup', { state: { completedIds } })
  const openNotifications = () => { setNotificationsRead(true); setDialog({ title: arabic ? 'الإشعارات' : 'Notifications', body: arabic ? 'لا توجد إشعارات جديدة.' : 'No new notifications.' }) }
  const openAccount = () => setDialog({ account: true, title: arabic ? 'حسابي' : 'My account', body: arabic ? 'مدير العيادة · مجموعة النور الطبية' : 'Clinic Admin · Al Noor Medical Group' })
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
    if (id === 'dashboard') return navigate('/clinic/overview')
    if (id === 'appointments') return navigate('/clinic/appointments')
    if (id === 'profile') return navigate('/clinic/profile')
    if (id === 'checklist') return openChecklist()
    const item = clinicNavigation.flatMap(group => group.items ?? [group]).find(item => item.id === id)
    setDialog({ title: arabic ? item.labelAr : item.label, body: arabic ? 'لا توجد بيانات للعرض بعد.' : 'No data to display yet.' })
  }
  return <ClinicLayout arabic={arabic} onToggleLanguage={() => i18n.changeLanguage(arabic ? 'en' : 'ar')} running={variant === 'running'} search={search} onSearchChange={setSearch} onNavigate={onNavigate} onNotifications={openNotifications} onAccount={openAccount} notificationCount={notificationsRead ? 0 : 3}>
    <div className="clinic-page-header"><h1>{arabic ? 'نظرة عامة على العيادة' : 'Clinic overview'}</h1><p>{arabic ? 'مجموعة النور الطبية · جميع الفروع · اليوم' : 'Al Noor Medical Group · all your branches · today'}</p></div>
    <OverviewNavigation arabic={arabic} />
    <SetupCard completedIds={completedIds} compact={variant === 'running'} arabic={arabic} search={search} onStepSelect={selectStep} onOpenChecklist={openChecklist} />
    {dialog && <ClinicDialog title={dialog.title} onClose={() => setDialog(null)} closeLabel={arabic ? 'إغلاق' : 'Close'}><p>{dialog.body}</p>{dialog.account && <SignOutButton />}</ClinicDialog>}
  </ClinicLayout>
}
