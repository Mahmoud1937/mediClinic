import QueryErrorState from '../../../shared/components/QueryErrorState'
import SignOutButton from '../../auth/components/SignOutButton'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ClinicLayout from '../../../layout/ClinicLayout'
import ClinicDialog from '../../../shared/components/ClinicDialog'
import { clinicNavigation } from '../../../sidebar/clinicNavigation'
import useClinicProfileQuery from '../hooks/useClinicProfileQuery'
import { clinicProfileCopy } from '../constants/clinicProfileCopy'
import { profileName, statusDetails } from '../constants/clinicProfile'
import { profileAssets, profileNavigationAssets } from '../constants/clinicProfileAssets'
import ClinicProfileHero from '../components/ClinicProfileHero'
import ClinicProfileDetails from '../components/ClinicProfileDetails'
import ClinicProfileHistory from '../components/ClinicProfileHistory'
import ClinicProfileCard from '../components/ClinicProfileCard'
import ClinicProfileSkeleton from '../components/ClinicProfileSkeleton'
import ClinicProfileIcon from '../components/ClinicProfileIcon'
import EditClinicProfileDialog from '../components/EditClinicProfileDialog'
import '../styles/clinic-profile.css'

export default function ClinicProfilePage() {
  const { i18n } = useTranslation()
  const arabic = i18n.language.startsWith('ar')
  const copy = clinicProfileCopy[arabic ? 'ar' : 'en']
  const query = useClinicProfileQuery()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const state = params.get('state')
  const [editing, setEditing] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [search, setSearch] = useState('')
  const [saved, setSaved] = useState(false)
  const [notificationsRead, setNotificationsRead] = useState(false)
  const status = state === 'suspended' ? 'Suspended' : state === 'closed' ? 'Closed' : query.data?.status
  const profile = query.data ? { ...query.data, status } : null
  const needsSetup=profile?.totalBranches===0
  const showEditor = editing || ['edit', 'errors'].includes(state)
  function closeEditor() {
    setEditing(false)
    if (['edit', 'errors'].includes(state)) setParams(current => {
      const next = new URLSearchParams(current); next.delete('state'); return next
    }, { replace: true })
  }
  function onNavigate(id) {
    const routes = { messages:'/clinic/messages', patients:'/clinic/patients',branches:'/clinic/branches', accounts:'/clinic/users', roles:'/clinic/roles', visits:'/clinic/visits', doctors:'/clinic/doctors', specialties:'/clinic/specialties',hours:'/clinic/scheduling','visit-types':'/clinic/visit-types',booking:'/clinic/online-booking', dashboard: '/clinic/overview', appointments: '/clinic/appointments', checklist: '/clinic/overview/setup', profile: '/clinic/profile' }
    if (routes[id]) return navigate(routes[id])
    const item = clinicNavigation.flatMap(group => group.items ?? [group]).find(item => item.id === id)
    if (item) setDialog({ title: arabic ? item.labelAr : item.label, body: arabic ? 'لا توجد بيانات للعرض بعد.' : 'No data to display yet.' })
  }
  const detail = statusDetails[status]
  return <ClinicLayout activeItem="profile" pageTitle={copy.title} searchLabel={copy.search}
    className="cp-workspace" clinicDisplayName={profile ? profileName(profile, arabic) : undefined}
    clinicLogo={profile?.logo?.dataUrl} iconAssets={profileNavigationAssets} brandMark={profileAssets.brand}
    arabic={arabic} onToggleLanguage={() => i18n.changeLanguage(arabic ? 'en' : 'ar')} running
    search={search} onSearchChange={setSearch} onNavigate={onNavigate}
    notificationCount={notificationsRead ? 0 : 3}
    onNotifications={() => { setNotificationsRead(true); setDialog({ title: arabic ? 'الإشعارات' : 'Notifications', body: arabic ? 'لا توجد إشعارات جديدة.' : 'No new notifications.' }) }}
    onAccount={() => setDialog({ account: true, title: arabic ? 'حسابي' : 'My account', body: `Clinic Admin · ${profile?.name ?? ''}` })}>
    {query.isPending || state === 'loading' ? <ClinicProfileSkeleton copy={copy} />
      : query.isError ? <QueryErrorState error={query.error} onRetry={() => query.refetch()} />
      : <div className="cp-page">
        {saved && <p className="cp-save-notice" role="status">{copy.saved}</p>}
        <ClinicProfileHero profile={profile} arabic={arabic} copy={needsSetup?{...copy,edit:arabic?'إعداد الملف':'Set up profile'}:copy} onEdit={() => { setSaved(false); setEditing(true) }} />
        {needsSetup&&<div className="cp-status-alert cp-tone-info"><ClinicProfileIcon name="info"/><div><strong>{arabic?'أضف أول فرع مع ملف العيادة.':'Add your first branch with the clinic profile.'}</strong><p>{arabic?'يُحفظان من نفس النموذج، وبعدها يمكنك إكمال الإعدادات.':'Both are saved from the same form. The other setup steps unlock after that.'}</p></div></div>}
        {status !== 'Active' && <div className={`cp-status-alert cp-tone-${detail.tone}`} role="status">
          <ClinicProfileIcon name={detail.icon} /><div><strong>{copy.clinicStatus} {arabic ? detail.labelAr : detail.label}</strong><p>{arabic ? detail.descriptionAr : detail.description}</p></div>
        </div>}
        <div className="cp-columns">
          <ClinicProfileDetails profile={profile} copy={copy} arabic={arabic} search={search} />
          <aside className="cp-side">
            <ClinicProfileCard title={copy.info} icon="info" className={status === 'Active' && !showEditor ? 'cp-info-primary' : ''}><p className="cp-info-body">{copy.infoBody}</p></ClinicProfileCard>
            <ClinicProfileHistory history={profile.history} copy={copy} arabic={arabic} />
          </aside>
        </div>
        {showEditor && <EditClinicProfileDialog setup={needsSetup} profile={profile} copy={copy} showErrors={state === 'errors'} onClose={closeEditor}
          onSuccess={savedProfile => { if(needsSetup&&savedProfile.firstBranchId){navigate('/clinic/branches/'+savedProfile.firstBranchId+'/hours');return} closeEditor(); setParams(current => { const next = new URLSearchParams(current); next.delete('state'); return next }, { replace: true }); setSaved(true) }} />}
      </div>}
    {dialog && <ClinicDialog title={dialog.title} onClose={() => setDialog(null)} closeLabel={copy.close}><p>{dialog.body}</p>{dialog.account && <SignOutButton />}</ClinicDialog>}
  </ClinicLayout>
}
