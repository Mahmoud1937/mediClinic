import VisitTypeIcon from './VisitTypeIcon'
import { formatDays, formatPrice } from '../constants/visitTypes'

export default function VisitTypeCard({ type, settings, badge, emptyText, footer }) {
  return <article className="vt-card">
    <header>
      <span className="vt-tile"><VisitTypeIcon name={type.icon} /></span>
      <h2>{type.label}</h2>
      <span className={`vt-badge vt-badge-${badge.tone}`}>{badge.label}</span>
    </header>
    {settings
      ? <dl>
          <div><dt>Duration</dt><dd>{settings.durationMinutes} min</dd></div>
          <div><dt>Price</dt><dd>{formatPrice(settings.price)}</dd></div>
          {type.daysLabel && <div><dt>{type.daysLabel}</dt><dd>{formatDays(settings.days)}</dd></div>}
        </dl>
      : <p className="vt-muted">{emptyText}</p>}
    {footer && <footer>{footer}</footer>}
  </article>
}
