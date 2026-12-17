import { useId } from 'react'
import { Controller } from 'react-hook-form'
import ClinicSelect from '../../../shared/components/ClinicSelect'

export default function ClinicProfileStatusField({ control, copy, error, disabled }) {
  const id = useId()
  return <div className="cp-field cp-status-field">
    <label htmlFor={id}>{copy.status}</label>
    <Controller name="status" control={control} render={({ field }) => <ClinicSelect
      id={id} name={field.name} value={field.value} onChange={field.onChange} onBlur={field.onBlur}
      disabled={disabled} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined}
      options={[
        { value: 'Active', label: copy.active },
        { value: 'Suspended', label: copy.suspended },
        { value: 'Closed', label: copy.closed },
      ]}
    />} />
    {error && <small className="cp-field-error" id={`${id}-error`}>{error}</small>}
  </div>
}
