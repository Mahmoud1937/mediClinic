import { useId } from 'react'
import AppointmentIcon from './AppointmentIcon'
import ClinicSelect from '../../../shared/components/ClinicSelect'

export default function AppointmentField({ label, hint, options, icon, className = '', ...props }) {
  const id = useId()
  return <div className={`appointment-field ${className}`}><label htmlFor={id}>{label}</label><span className="appointment-field-control">
    {icon && <AppointmentIcon name={icon} />}
    {options ? <ClinicSelect id={id} options={options} indicator={<AppointmentIcon name="down" />} {...props} /> : <input id={id} {...props} />}
    {!options && props.type === 'date' && <AppointmentIcon name="date" />}
  </span>{hint && <small>{hint}</small>}</div>
}
