import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import { onlineBookingDefaults } from '../constants/onlineBooking'
import { onlineBookingSchema } from '../schema/onlineBookingSchema'
import useOnlineBookingMutation from '../hooks/useOnlineBookingMutation'
import OnlineBookingIcon from './OnlineBookingIcon'

const switches = [
  { name: 'isEnabled', label: 'Patients can book online' },
  { name: 'requiresApproval', label: 'Online bookings need staff approval', hint: 'They start as Pending approval.' },
  { name: 'allowsNewPatients', label: 'Unregistered patients can book' },
]
const numbers = [
  { name: 'windowDays', label: 'Booking window (days)', hint: 'How far ahead patients can book.' },
  { name: 'leadMinutes', label: 'Minimum lead time (minutes)', hint: 'Stops bookings too close to now.' },
]

export default function BookingRulesDialog({ settings, onClose, onSaved }) {
  const initial = settings ?? onlineBookingDefaults
  const { register, handleSubmit, setError, formState: { errors } } = useForm({
    resolver: zodResolver(onlineBookingSchema),
    defaultValues: {
      isEnabled: initial.isEnabled,
      requiresApproval: initial.requiresApproval,
      allowsNewPatients: initial.allowsNewPatients,
      windowDays: String(initial.windowDays),
      leadMinutes: String(initial.leadMinutes),
    },
  })
  const mutation = useOnlineBookingMutation(onSaved, setError)
  const busy = mutation.isPending

  return <DirectoryDialog title="Online booking rules" onClose={onClose} busy={busy} actionLabel={busy ? 'Saving…' : 'Save'} onSubmit={handleSubmit(values => mutation.mutate(values))}>
    {mutation.isError && <div className="booking-alert is-error" role="alert">
      <OnlineBookingIcon name="critical" />
      <div><strong>Couldn&apos;t save your changes.</strong><p>{['forbidden', 'unauthorized'].includes(mutation.error.code) ? getErrorMessage(mutation.error) : "The server didn't respond. Nothing was changed, and what you entered is still here. Try again."}</p></div>
    </div>}
    <div className="booking-switches">
      {switches.map(item => <div key={item.name}>
        <label className="booking-switch"><input type="checkbox" role="switch" disabled={busy} aria-describedby={item.hint ? `booking-${item.name}-hint` : undefined} {...register(item.name)} />{item.label}</label>
        {item.hint && <small id={`booking-${item.name}-hint`}>{item.hint}</small>}
      </div>)}
    </div>
    <div className="booking-fields">
      {numbers.map(item => <div key={item.name} className="directory-field">
        <label htmlFor={`booking-${item.name}`}>{item.label}</label>
        <input id={`booking-${item.name}`} inputMode="numeric" autoComplete="off" disabled={busy} aria-invalid={!!errors[item.name]} aria-describedby={`booking-${item.name}-note`} {...register(item.name)} />
        <small id={`booking-${item.name}-note`} className={errors[item.name] ? 'directory-field-error' : undefined}>{errors[item.name]?.message ?? item.hint}</small>
      </div>)}
    </div>
  </DirectoryDialog>
}
