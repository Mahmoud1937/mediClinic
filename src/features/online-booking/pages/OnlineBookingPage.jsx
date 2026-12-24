import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import ClinicButton from '../../../shared/components/ClinicButton'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import usePermission from '../../auth/hooks/usePermission'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import useClinicProfileQuery from '../../clinic-profile/hooks/useClinicProfileQuery'
import useOnlineBookingQuery from '../hooks/useOnlineBookingQuery'
import OnlineBookingIcon from '../components/OnlineBookingIcon'
import BookingRules from '../components/BookingRules'
import BookingWindow from '../components/BookingWindow'
import BookingHistory from '../components/BookingHistory'
import BookingRulesDialog from '../components/BookingRulesDialog'
import '../styles/online-booking.css'

const tabs = [{ id: 'settings', label: 'Booking settings', icon: 'globe' }, { id: 'history', label: 'Change history', icon: 'list' }]

export default function OnlineBookingPage() {
  const query = useOnlineBookingQuery()
  const profile = useClinicProfileQuery()
  const canEdit = usePermission(PERMISSIONS.onlineBookingUpdate)
  const [params, setParams] = useSearchParams()
  const [editing, setEditing] = useState(false)

  const settings = query.data
  const closed = profile.data?.status === 'Closed'
  const tab = params.get('tab') === 'history' ? 'history' : 'settings'
  const editable = canEdit && !closed

  function saved() {
    setEditing(false)
    toast.success('Online booking rules saved.', { position: 'bottom-center', style: { background: '#161b22', color: '#fff', fontSize: '13px', borderRadius: '8px' } })
  }

  const action = <ClinicButton size="medium" variant={closed ? 'secondary' : 'primary'} disabled={closed} onClick={() => setEditing(true)}>
    <OnlineBookingIcon name={closed ? 'lock' : settings ? 'edit' : 'plus'} size={18} />{settings ? 'Edit settings' : 'Set up'}
  </ClinicButton>

  let content
  if (query.isPending) content = <p role="status">Loading…</p>
  else if (query.isError) content = <QueryErrorState error={query.error} onRetry={() => query.refetch()} />
  else if (!settings) content = <section className="booking-card booking-empty">
    <span className="booking-empty-icon"><OnlineBookingIcon name="globe" size={20} /></span>
    <h2>Not set up yet</h2>
    <p>{canEdit ? 'Decide whether patients can book online and on what terms.' : 'A clinic admin has not set the online booking rules yet.'}</p>
    {editable && <ClinicButton size="medium" variant="primary" onClick={() => setEditing(true)}>Set up</ClinicButton>}
  </section>
  else content = <>
    {!settings.isEnabled && <div className="booking-alert" role="status"><OnlineBookingIcon name="critical" /><div><strong>Online booking is off.</strong><p>Patients can&apos;t book on the public site. Reception bookings are unaffected.</p></div></div>}
    <div className="booking-card">
      <nav className="booking-tabs" aria-label="Online booking sections">
        {tabs.map(item => <button key={item.id} type="button" aria-current={tab === item.id ? 'page' : undefined} onClick={() => setParams(item.id === 'settings' ? {} : { tab: item.id }, { replace: true })}><OnlineBookingIcon name={item.icon} />{item.label}</button>)}
      </nav>
      {tab === 'history'
        ? <BookingHistory entries={settings.history} />
        : <><BookingRules settings={settings} /><BookingWindow windowDays={settings.windowDays} leadMinutes={settings.leadMinutes} /></>}
    </div>
  </>

  return <DirectoryShell activeItem="booking" className="booking-workspace" title={<><span className="booking-crumb">Configuration</span><span className="booking-crumb">›</span>Online booking</>}>
    {closed && <div className="booking-alert is-error" role="status"><OnlineBookingIcon name="critical" /><div><strong>The clinic is Closed.</strong><p>You can read existing records. Creating or changing records is blocked.</p></div></div>}
    <header className="directory-page-header">
      <div><h1>Online booking</h1><p>Rules for bookings made on the public Clinic site. There is one record for the whole clinic.</p></div>
      {canEdit && query.isSuccess && action}
    </header>
    {content}
    {editing && editable && <BookingRulesDialog settings={settings} onClose={() => setEditing(false)} onSaved={saved} />}
  </DirectoryShell>
}
