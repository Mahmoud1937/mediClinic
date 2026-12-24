import ClinicButton from '../../../shared/components/ClinicButton'
import { formatDays, formatPrice, visitType } from '../constants/visitTypes'

const initials = name => name.replace(/^Dr\.\s*/i, '').split(/\s+/).map(word => word[0]).slice(0, 2).join('').toUpperCase()

export default function OverridesTab({ data, doctorName, canEdit, closed, onEdit, onRemove }) {
  return <>
    <p className="vt-muted">An override replaces the clinic default for one doctor and visit type.</p>
    {!data.overrides.length
      ? <div className="vt-empty"><h2>No doctor overrides</h2><p>Every doctor uses the clinic defaults.</p></div>
      : <div className="vt-table-scroll"><table className="vt-table">
          <thead><tr>{['Doctor', 'Visit type', 'Status', 'Duration', 'Price', 'Validity / interval', ...(canEdit ? ['Actions'] : [])].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{data.overrides.map(item => {
            const base = data.defaults[item.type]
            const name = doctorName(item.doctorId)
            return <tr key={item.id}>
              <td><span className="vt-doctor"><span className="vt-avatar" aria-hidden="true">{initials(name)}</span><strong>{name}</strong></span></td>
              <td>{visitType(item.type).label}</td>
              <td><span className={`vt-badge vt-badge-${item.isEnabled ? 'good' : 'neutral'}`}>● {item.isEnabled ? 'Enabled' : 'Disabled'}</span></td>
              <td>{item.durationMinutes} min{base && <small>Clinic: {base.durationMinutes} min</small>}</td>
              <td>{formatPrice(item.price)}{base && <small>Clinic: {formatPrice(base.price)}</small>}</td>
              <td>{formatDays(item.days)}</td>
              {canEdit && <td><span className="vt-row-actions"><ClinicButton disabled={closed} onClick={() => onEdit(item)}>Edit</ClinicButton><ClinicButton disabled={closed} onClick={() => onRemove(item)}>Remove</ClinicButton></span></td>}
            </tr>
          })}</tbody>
        </table></div>}
  </>
}
