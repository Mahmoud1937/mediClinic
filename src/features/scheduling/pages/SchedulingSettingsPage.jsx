import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import ClinicButton from '../../../shared/components/ClinicButton'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import useClinicDirectoryQuery from '../../../shared/hooks/useClinicDirectoryQuery'
import usePermission from '../../auth/hooks/usePermission'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import useClinicProfileQuery from '../../clinic-profile/hooks/useClinicProfileQuery'
import useSchedulingQuery from '../hooks/useSchedulingQuery'
import SchedulingIcon from '../components/SchedulingIcon'
import GracePeriodCard from '../components/GracePeriodCard'
import LatePolicyCard from '../components/LatePolicyCard'
import ChangeHistory from '../components/ChangeHistory'
import LateArrivalDialog from '../components/LateArrivalDialog'
import '../styles/scheduling.css'

const tabs = [{ id: 'late', label: 'Late arrivals', icon: 'timer' }, { id: 'history', label: 'Change history', icon: 'list' }]

export default function SchedulingSettingsPage() {
  const query = useSchedulingQuery()
  const directory = useClinicDirectoryQuery()
  const profile = useClinicProfileQuery()
  const canEdit = usePermission(PERMISSIONS.schedulingUpdate)
  const [params, setParams] = useSearchParams()
  const [editing, setEditing] = useState(false)

  const settings = query.data
  const closed = profile.data?.status === 'Closed'
  // Setup steps unlock in order: doctors have to exist before scheduling rules.
  const locked = directory.data ? !directory.data.doctors.some(doctor => doctor.isActive) : false
  const tab = params.get('tab') === 'history' ? 'history' : 'late'
  const editable = canEdit && !closed

  function saved() {
    setEditing(false)
    toast.success('Scheduling settings saved.', { position: 'bottom-center', style: { background: '#161b22', color: '#fff', fontSize: '13px', borderRadius: '8px' } })
  }

  const action = settings
    ? <ClinicButton size="medium" variant={closed ? 'secondary' : 'primary'} disabled={closed} onClick={() => setEditing(true)}><SchedulingIcon name={closed ? 'lock' : 'edit'} size={18} />Edit settings</ClinicButton>
    : <ClinicButton size="medium" variant="primary" disabled={closed} onClick={() => setEditing(true)}><SchedulingIcon name="plus" size={18} />Set up</ClinicButton>

  let content
  if (query.isPending || directory.isLoading) content = <p role="status">Loading…</p>
  else if (query.isError) content = <QueryErrorState error={query.error} onRetry={() => query.refetch()} />
  else if (locked) content = <section className="scheduling-card scheduling-empty">
    <span className="scheduling-empty-icon is-locked"><SchedulingIcon name="lock" size={20} /></span>
    <h2>This page is locked</h2>
    <p>Complete Doctor profiles and schedules first. Setup steps unlock in order, the same as the setup card on the dashboard.</p>
    <div><Link className="clinic-button clinic-button-primary clinic-button-medium" to="/clinic/doctors">Go to Doctor profiles and schedules</Link><Link className="clinic-button clinic-button-secondary clinic-button-medium" to="/clinic/overview">Back to dashboard</Link></div>
  </section>
  else if (!settings) content = <section className="scheduling-card scheduling-empty">
    <span className="scheduling-empty-icon"><SchedulingIcon name="sliders" size={20} /></span>
    <h2>Not set up yet</h2>
    <p>{canEdit ? 'Choose a grace period and what happens to late patients.' : 'A clinic admin has not set the late arrival rules yet.'}</p>
    {editable && <ClinicButton size="medium" variant="primary" onClick={() => setEditing(true)}>Set up</ClinicButton>}
  </section>
  else if (!canEdit) content = <>
    <div className="scheduling-card"><GracePeriodCard minutes={settings.graceMinutes} /></div>
    <div className="scheduling-card"><LatePolicyCard value={settings.latePolicy} /></div>
  </>
  else content = <div className="scheduling-card">
    <nav className="scheduling-tabs" aria-label="Scheduling settings sections">
      {tabs.map(item => <button key={item.id} type="button" aria-current={tab === item.id ? 'page' : undefined} onClick={() => setParams(item.id === 'late' ? {} : { tab: item.id }, { replace: true })}><SchedulingIcon name={item.icon} />{item.label}</button>)}
    </nav>
    {tab === 'history'
      ? <ChangeHistory entries={settings.history} />
      : <><GracePeriodCard minutes={settings.graceMinutes} /><LatePolicyCard value={settings.latePolicy} /></>}
  </div>

  return <DirectoryShell activeItem="hours" className="scheduling-workspace" title={<><span className="scheduling-crumb">Configuration</span><span className="scheduling-crumb">›</span>Scheduling settings</>}>
    {closed && <div className="scheduling-alert" role="status"><SchedulingIcon name="critical" /><div><strong>The clinic is Closed.</strong><p>You can read existing records. Creating or changing records is blocked.</p></div></div>}
    <header className="directory-page-header">
      <div><h1>Scheduling settings</h1><p>{locked ? 'Online booking and late arrivals' : 'How late arrivals are handled. There is one record for the whole clinic.'}</p></div>
      {canEdit && !locked && query.isSuccess && action}
    </header>
    {content}
    {editing && editable && <LateArrivalDialog settings={settings} onClose={() => setEditing(false)} onSaved={saved} />}
  </DirectoryShell>
}
