import { useState } from 'react'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import { visitTypes } from '../constants/visitTypes'
import VisitTypeCard from './VisitTypeCard'
import VisitTypeIcon from './VisitTypeIcon'

export default function ByDoctorTab({ data, doctors, canEdit, closed, onAdd, onEdit, onRemove }) {
  const [selected, setSelected] = useState('')
  const doctor = doctors.find(item => item.id === selected) ?? doctors[0]
  return <>
    <p className="vt-muted">Pick a doctor to see the settings used when they are booked.</p>
    {!doctor
      ? <div className="vt-empty"><span className="vt-empty-icon"><VisitTypeIcon name="examination" size={20} /></span><h2>No doctor profiles yet</h2><p>Create a doctor profile first.</p></div>
      : <>
          <div className="directory-field vt-doctor-picker">
            <label htmlFor="vt-doctor-picker">Doctor</label>
            <div className="directory-select-field"><ClinicSelect id="vt-doctor-picker" options={doctors.map(item => ({ value: item.id, label: item.name }))} value={doctor.id} onChange={event => setSelected(event.target.value)} /></div>
          </div>
          <div className="vt-grid">{visitTypes.map(type => {
            const override = data.overrides.find(item => item.doctorId === doctor.id && item.type === type.id)
            const settings = override ?? data.defaults[type.id]
            return <VisitTypeCard key={type.id} type={type} settings={settings} emptyText="The clinic default is not configured yet."
              badge={override ? { tone: 'info', label: '● Doctor override' } : { tone: 'neutral', label: 'Clinic default' }}
              footer={canEdit && (override
                ? <><ClinicButton disabled={closed} onClick={() => onRemove(override)}>Remove</ClinicButton><ClinicButton disabled={closed} onClick={() => onEdit(override)}><VisitTypeIcon name="edit" />Edit override</ClinicButton></>
                : <ClinicButton className="vt-end" disabled={closed} onClick={() => onAdd(type.id, doctor.id)}><VisitTypeIcon name="plus" />Add override</ClinicButton>)} />
          })}</div>
        </>}
  </>
}
