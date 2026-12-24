import timeAgo from '../../../shared/utils/timeAgo'
import { summarize } from '../constants/onlineBooking'

const initials = name => name.split(/\s+/).map(word => word[0]).slice(0, 2).join('').toUpperCase()
const stamp = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
const when = at => Date.now() - Date.parse(at) < 86_400_000 ? timeAgo(at) : stamp.format(new Date(at))

export default function BookingHistory({ entries }) {
  return <section className="booking-section" aria-labelledby="booking-history">
    <div><h2 id="booking-history">Change history</h2><p>Every change to these settings, from the audit log.</p></div>
    <ul className="booking-history">{entries.map(entry => <li key={entry.id}>
      <span className="booking-avatar" aria-hidden="true">{initials(entry.actor)}</span>
      <div><p>{summarize(entry)}</p><small>{entry.actor} · <time dateTime={entry.at}>{when(entry.at)}</time></small></div>
    </li>)}</ul>
  </section>
}
