import timeAgo from '../../../shared/utils/timeAgo'
import { visitType } from '../constants/visitTypes'

const actions = { created: { tone: 'good', label: 'Created' }, updated: { tone: 'info', label: 'Updated' }, deleted: { tone: 'crit', label: 'Deleted' } }
const initials = name => name.split(/\s+/).map(word => word[0]).slice(0, 2).join('').toUpperCase()

function describe({ action, type, doctorName }) {
  const label = visitType(type)?.label ?? type
  if (!doctorName) return `${label} clinic default ${action === 'created' ? 'set up' : 'updated'}`
  if (action === 'created') return `${label} override added for ${doctorName}`
  if (action === 'deleted') return `${label} override removed for ${doctorName}`
  return `${label} override for ${doctorName} updated`
}

export default function HistoryTab({ entries }) {
  return <>
    <h2 className="vt-heading">Change history</h2>
    {!entries.length
      ? <p className="vt-muted">No changes recorded yet. Every change you save here is written to the audit log.</p>
      : <ul className="vt-history">{entries.map(entry => <li key={entry.id}>
          <span className="vt-avatar" aria-hidden="true">{initials(entry.actor)}</span>
          <div><strong>{describe(entry)}</strong><small>{entry.actor} · <time dateTime={entry.at}>{timeAgo(entry.at)}</time></small></div>
          <span className={`vt-badge vt-badge-${actions[entry.action].tone}`}>{actions[entry.action].label}</span>
        </li>)}</ul>}
  </>
}
