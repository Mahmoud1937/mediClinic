import { useId } from 'react'

export default function ClinicProfileField({ label, error, hint, registration, ...props }) {
  const id = useId()
  return <div className="cp-field"><label htmlFor={id}>{label}</label>
    <input id={id} aria-invalid={!!error} aria-describedby={error || hint ? `${id}-help` : undefined} {...registration} {...props} />
    {(error || hint) && <small id={`${id}-help`} className={error ? 'cp-field-error' : ''}>{error || hint}</small>}
  </div>
}
