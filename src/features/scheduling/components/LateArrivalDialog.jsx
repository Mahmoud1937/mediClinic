import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import { latePolicies } from '../constants/scheduling'
import { schedulingSchema } from '../schema/schedulingSchema'
import useSchedulingMutation from '../hooks/useSchedulingMutation'
import SchedulingIcon from './SchedulingIcon'

export default function LateArrivalDialog({ settings, onClose, onSaved }) {
  const { register, control, handleSubmit, setError, formState: { errors } } = useForm({
    resolver: zodResolver(schedulingSchema),
    defaultValues: { graceMinutes: String(settings?.graceMinutes ?? 10), latePolicy: settings?.latePolicy ?? '' },
  })
  const mutation = useSchedulingMutation(onSaved, setError)
  const busy = mutation.isPending

  return <DirectoryDialog title="Late arrival rules" onClose={onClose} busy={busy} actionLabel={busy ? 'Saving…' : 'Save'} onSubmit={handleSubmit(values => mutation.mutate(values))}>
    {mutation.isError && <div className="scheduling-alert" role="alert">
      <SchedulingIcon name="critical" />
      <div><strong>Couldn&apos;t save your changes.</strong><p>{['forbidden', 'unauthorized'].includes(mutation.error.code) ? getErrorMessage(mutation.error) : "The server didn't respond. Nothing was changed, and what you entered is still here. Try again."}</p></div>
    </div>}
    <div className="scheduling-fields">
      <div className="directory-field">
        <label htmlFor="scheduling-grace-input">Grace period (minutes)</label>
        <input id="scheduling-grace-input" inputMode="numeric" autoComplete="off" disabled={busy} aria-invalid={!!errors.graceMinutes} aria-describedby={errors.graceMinutes ? 'scheduling-grace-error' : undefined} {...register('graceMinutes')} />
        {errors.graceMinutes && <small id="scheduling-grace-error" className="directory-field-error">{errors.graceMinutes.message}</small>}
      </div>
      <div className="directory-field">
        <label htmlFor="scheduling-policy-input">Late patient policy</label>
        <div className={`directory-select-field${errors.latePolicy ? ' is-invalid' : ''}`}>
          <Controller name="latePolicy" control={control} render={({ field }) => <ClinicSelect id="scheduling-policy-input" placeholder="Select..." options={latePolicies.map(({ value, title }) => ({ value, label: title }))} value={field.value} disabled={busy} aria-invalid={!!errors.latePolicy} onChange={event => field.onChange(event.target.value)} />} />
        </div>
        {errors.latePolicy
          ? <small className="directory-field-error">{errors.latePolicy.message}</small>
          : <small>Applied after the grace period.</small>}
      </div>
    </div>
  </DirectoryDialog>
}
