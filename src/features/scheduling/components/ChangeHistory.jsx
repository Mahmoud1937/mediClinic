import timeAgo from '../../../shared/utils/timeAgo'
import { policyTitle } from '../constants/scheduling'

const initials = name => name.split(/\s+/).map(word => word[0]).slice(0, 2).join('').toUpperCase()

export default function ChangeHistory({ entries }) {
  return <section className="scheduling-section" aria-labelledby="scheduling-history">
    <div><h2 id="scheduling-history">Change history</h2><p className="scheduling-muted">Every change to these settings, from the audit log.</p></div>
    {entries.length
      ? <ul className="scheduling-history">{entries.map(entry => <li key={entry.id}>
          <span className="scheduling-avatar" aria-hidden="true">{initials(entry.actor)}</span>
          <div><p>Late arrival: {entry.graceMinutes} min grace, {policyTitle(entry.latePolicy)}</p><small>{entry.actor} · <time dateTime={entry.at}>{timeAgo(entry.at)}</time></small></div>
        </li>)}</ul>
      : <p className="scheduling-muted">No changes recorded yet. Every change you save here is written to the audit log.</p>}
  </section>
}
