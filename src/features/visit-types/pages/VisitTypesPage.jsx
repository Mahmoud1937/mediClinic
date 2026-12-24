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
import useVisitTypesQuery from '../hooks/useVisitTypesQuery'
import VisitTypeIcon from '../components/VisitTypeIcon'
import VisitTypeDialog from '../components/VisitTypeDialog'
import RemoveOverrideDialog from '../components/RemoveOverrideDialog'
import ClinicDefaultsTab from '../components/ClinicDefaultsTab'
import OverridesTab from '../components/OverridesTab'
import ByDoctorTab from '../components/ByDoctorTab'
import HistoryTab from '../components/HistoryTab'
import '../styles/visit-types.css'

const allTabs = [
  { id: 'defaults', label: 'Clinic defaults', icon: 'layers' },
  { id: 'overrides', label: 'Doctor overrides', icon: 'examination' },
  { id: 'doctor', label: 'Settings by doctor', icon: 'user' },
  { id: 'history', label: 'History', icon: 'list', editorsOnly: true },
]

export default function VisitTypesPage() {
  const query = useVisitTypesQuery()
  const directory = useClinicDirectoryQuery()
  const profile = useClinicProfileQuery()
  const canEdit = usePermission(PERMISSIONS.visitTypesUpdate)
  const [params, setParams] = useSearchParams()
  const [dialog, setDialog] = useState(null)
  const [removing, setRemoving] = useState(null)

  const data = query.data
  const closed = profile.data?.status === 'Closed'
  const locked = profile.data?.totalBranches === 0
  const tabs = allTabs.filter(item => canEdit || !item.editorsOnly)
  const tab = tabs.some(item => item.id === params.get('tab')) ? params.get('tab') : 'defaults'
  const showTab = id => setParams(id === 'defaults' ? {} : { tab: id }, { replace: true })

  const users = directory.data?.users ?? []
  const nameOf = doctor => users.find(user => user.id === doctor.userId)?.name ?? 'Unknown doctor'
  const allDoctors = (directory.data?.doctors ?? []).map(doctor => ({ id: doctor.id, name: nameOf(doctor), isActive: doctor.isActive }))
  const doctors = allDoctors.filter(doctor => doctor.isActive)
  const doctorName = id => allDoctors.find(doctor => doctor.id === id)?.name ?? 'Unknown doctor'

  const addOverride = (type, doctorId) => setDialog({ kind: 'override', type, doctorId })
  const editOverride = override => setDialog({ kind: 'override', override })
  function done(message) {
    setDialog(null); setRemoving(null)
    toast.success(message, { position: 'bottom-center', style: { background: '#161b22', color: '#fff', fontSize: '13px', borderRadius: '8px' } })
  }

  let content
  if (query.isPending || directory.isLoading) content = <p role="status">Loading…</p>
  else if (query.isError) content = <QueryErrorState error={query.error} onRetry={() => query.refetch()} />
  else if (locked) content = <section className="vt-panel vt-empty">
    <span className="vt-empty-icon is-locked"><VisitTypeIcon name="lock" size={20} /></span>
    <h2>This page is locked</h2>
    <p>Complete Clinic profile first. Setup steps unlock in order, the same as the setup card on the dashboard.</p>
    <div className="vt-row-actions"><Link className="clinic-button clinic-button-primary clinic-button-medium" to="/clinic/profile">Go to Clinic profile</Link><Link className="clinic-button clinic-button-secondary clinic-button-medium" to="/clinic/overview">Back to dashboard</Link></div>
  </section>
  else content = <div className="vt-panel">
    <nav className="vt-tabs" aria-label="Visit type sections">
      {tabs.map(item => <button key={item.id} type="button" aria-current={tab === item.id ? 'page' : undefined} onClick={() => showTab(item.id)}>
        <VisitTypeIcon name={item.icon} />{item.label}
        {item.id === 'overrides' && data.overrides.length > 0 && <span className="vt-count">{data.overrides.length}</span>}
      </button>)}
    </nav>
    <div className="vt-body">
      {tab === 'defaults' && <ClinicDefaultsTab data={data} canEdit={canEdit} closed={closed} onEdit={type => setDialog({ kind: 'default', type })} onShowOverrides={() => showTab('overrides')} />}
      {tab === 'overrides' && <OverridesTab data={data} doctorName={doctorName} canEdit={canEdit} closed={closed} onEdit={editOverride} onRemove={setRemoving} />}
      {tab === 'doctor' && <ByDoctorTab data={data} doctors={doctors} canEdit={canEdit} closed={closed} onAdd={addOverride} onEdit={editOverride} onRemove={setRemoving} />}
      {tab === 'history' && <HistoryTab entries={data.history} />}
    </div>
  </div>

  return <DirectoryShell activeItem="visit-types" className="vt-workspace" title={<><span className="vt-crumb">Configuration</span><span className="vt-crumb">›</span>Visit types</>}>
    {closed && <div className="vt-alert" role="status"><VisitTypeIcon name="critical" /><div><strong>The clinic is Closed.</strong><p>You can read existing records. Creating or changing records is blocked.</p></div></div>}
    <header className="directory-page-header">
      <div><h1>Visit types</h1><p>Duration, price and validity for each visit type. Clinic defaults apply unless a doctor has an override.</p></div>
      {canEdit && !locked && query.isSuccess && <ClinicButton size="medium" variant="primary" disabled={closed || !doctors.length} onClick={() => addOverride()}><VisitTypeIcon name="plus" size={18} />Add override</ClinicButton>}
    </header>
    {content}
    {dialog && canEdit && !closed && <VisitTypeDialog target={dialog} data={data} doctors={dialog.override ? allDoctors : doctors} onClose={() => setDialog(null)} onSaved={done} />}
    {removing && <RemoveOverrideDialog override={removing} doctorName={doctorName(removing.doctorId)} onClose={() => setRemoving(null)} onRemoved={done} />}
  </DirectoryShell>
}
