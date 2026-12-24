import { latePolicies } from '../constants/scheduling'
import SchedulingIcon from './SchedulingIcon'

export default function LatePolicyCard({ value }) {
  return <section className="scheduling-section" aria-labelledby="scheduling-policy">
    <div className="scheduling-section-header">
      <span className="scheduling-tile"><SchedulingIcon name="sliders" /></span>
      <div><h2 id="scheduling-policy">Late patient policy</h2><p>Applied after the grace period. Change it with Edit settings.</p></div>
    </div>
    <ul className="scheduling-options">
      {latePolicies.map(policy => {
        const selected = policy.value === value
        return <li key={policy.value} className={selected ? 'is-selected' : undefined} aria-current={selected || undefined}>
          <strong>{policy.title}</strong><p>{policy.description}</p>
          <span className="scheduling-tick" aria-hidden="true">{selected && <SchedulingIcon name="check" size={12} />}</span>
        </li>
      })}
    </ul>
  </section>
}
