import ClinicButton from '../../../shared/components/ClinicButton'
import { visitTypes } from '../constants/visitTypes'
import VisitTypeCard from './VisitTypeCard'
import VisitTypeIcon from './VisitTypeIcon'

function badgeFor(settings) {
  if (!settings) return { tone: 'warn', label: '● Not configured' }
  return settings.isEnabled ? { tone: 'good', label: '● Enabled' } : { tone: 'neutral', label: '● Disabled' }
}

export default function ClinicDefaultsTab({ data, canEdit, closed, onEdit, onShowOverrides }) {
  return <>
    <p className="vt-muted">Used for every doctor without an override.</p>
    <div className="vt-grid">{visitTypes.map(type => {
      const settings = data.defaults[type.id]
      const count = data.overrides.filter(item => item.type === type.id).length
      return <VisitTypeCard key={type.id} type={type} settings={settings} badge={badgeFor(settings)} emptyText="Set a duration and price before it can be booked."
        footer={<>
          {count
            ? <button type="button" className="vt-link" onClick={onShowOverrides}>{count} doctor {count === 1 ? 'override' : 'overrides'}</button>
            : <span className="vt-muted">No doctor overrides</span>}
          {canEdit && <ClinicButton disabled={closed} variant={settings ? 'secondary' : 'primary'} onClick={() => onEdit(type.id)}>
            {settings ? <><VisitTypeIcon name="edit" />Edit</> : 'Set up'}
          </ClinicButton>}
        </>} />
    })}</div>
    <ul className="vt-note">
      <li>A free visit still appears on the invoice, with a price of 0.</li>
      <li>Consultation validity: how many days a consultation stays valid after its source examination.</li>
      <li>Follow-up interval is a scheduling recommendation, not an expiry rule.</li>
      <li>Slot length uses the requested service&apos;s duration when there is one, otherwise the visit type duration.</li>
    </ul>
  </>
}
