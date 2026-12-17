import ClinicAvatar from '../../../shared/components/ClinicAvatar'
import ClinicProfileCard from './ClinicProfileCard'

function dateLabel(value, arabic) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const day = new Intl.DateTimeFormat(arabic ? 'ar-EG' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
  const time = new Intl.DateTimeFormat(arabic ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }).format(date)
  return `${day}, ${time}`
}
export default function ClinicProfileHistory({ history, copy, arabic }) {
  return <ClinicProfileCard title={copy.history} description={copy.historyHint} icon="list">
    <ol className="cp-history">{history.map(entry => <li key={entry.id}>
      <ClinicAvatar size="small" className="cp-history-avatar" initials={entry.initials} />
      <div><p>{entry.kind === 'created' ? copy.created : `${copy.updated} ${entry.fields.map(field => field === 'name' && !arabic ? 'name' : copy[field].toLocaleLowerCase()).join(arabic ? '، ' : ', ')}`}</p>
        <small>{entry.actor === 'System' ? copy.system : entry.actor} · {dateLabel(entry.at, arabic)}</small></div>
    </li>)}</ol>
  </ClinicProfileCard>
}
