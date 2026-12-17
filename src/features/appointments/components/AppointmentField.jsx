import { useId } from 'react'
import AppointmentIcon from './AppointmentIcon'
import ClinicSelect from '../../../shared/components/ClinicSelect'

export default function AppointmentField({ label, hint, options, icon, error, inputRef, className = '', ...props }) {
  const id = useId()
  const accessibility = { 'aria-invalid': !!error, 'aria-describedby': error || hint ? `${id}-help` : undefined }
  return <div className={`appointment-field ${className}`}><label htmlFor={id}>{label}</label><span className="appointment-field-control">
    {icon && <AppointmentIcon name={icon} />}
    {options ? <ClinicSelect id={id} options={options} indicator={<AppointmentIcon name="down" />} {...accessibility} {...props} /> : <input ref={inputRef} id={id} {...accessibility} {...props} />}
    {!options && props.type === 'date' && <AppointmentIcon name="date" />}
  </span>{(error || hint) && <small id={`${id}-help`} className={error ? 'appointment-form-error' : undefined} role={error ? 'alert' : undefined}>{error || hint}</small>}</div>
}
