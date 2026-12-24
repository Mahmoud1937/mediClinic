import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import { visitType, visitTypes } from '../constants/visitTypes'
import { visitTypeSchema } from '../schema/visitTypeSchema'
import { saveClinicDefault, saveOverride } from '../services/visitTypesService'
import useVisitTypesMutation from '../hooks/useVisitTypesMutation'

const toForm = settings => ({
  isEnabled: settings?.isEnabled ?? true,
  duration: String(settings?.durationMinutes ?? 20),
  charge: settings && settings.price > 0 ? 'price' : 'free',
  price: settings?.price ? String(settings.price) : '',
  days: settings?.days ? String(settings.days) : '',
})

// target: { kind: 'default', type } or { kind: 'override', type?, doctorId?, override? }
export default function VisitTypeDialog({ target, data, doctors, onClose, onSaved }) {
  const isOverride = target.kind === 'override'
  const editing = target.override
  const initialType = editing?.type ?? target.type ?? visitTypes[0].id
  const { register, control, handleSubmit, setError, setValue, getValues, clearErrors, formState: { errors } } = useForm({
    resolver: zodResolver(visitTypeSchema),
    defaultValues: {
      ...toForm(editing ?? data.defaults[initialType]),
      type: initialType,
      doctorId: isOverride ? editing?.doctorId ?? target.doctorId ?? doctors[0]?.id ?? '' : '',
    },
  })
  const [typeId, charge, doctorId] = useWatch({ control, name: ['type', 'charge', 'doctorId'] })
  const type = visitType(typeId)
  const doctorName = doctors.find(doctor => doctor.id === doctorId)?.name ?? ''
  const mutation = useVisitTypesMutation(isOverride ? saveOverride : saveClinicDefault, () => onSaved(isOverride
    ? editing ? 'Override saved.' : 'Override added.'
    : `${type.label} clinic default saved.`), setError)
  const busy = mutation.isPending
  const title = !isOverride ? `${type.label}: clinic default` : editing ? `${type.label}: ${doctorName}` : 'Add doctor override'
  const fieldError = name => errors[name] && <small className="directory-field-error">{errors[name].message}</small>

  // A new override starts from the clinic default of the chosen visit type.
  function changeType(value) {
    clearErrors()
    const { doctorId: currentDoctor } = getValues()
    for (const [name, next] of Object.entries({ ...toForm(data.defaults[value]), type: value, doctorId: currentDoctor })) setValue(name, next)
  }

  function select(name, label, options, onValue) {
    const id = `vt-${name}`
    return <div className="directory-field">
      <label htmlFor={id}>{label}</label>
      <div className={`directory-select-field${errors[name] ? ' is-invalid' : ''}`}>
        <Controller name={name} control={control} render={({ field }) => <ClinicSelect id={id} options={options} value={field.value} disabled={busy} aria-invalid={!!errors[name]} onChange={event => { clearErrors(name); if (onValue) onValue(event.target.value); else field.onChange(event.target.value) }} />} />
      </div>
      {fieldError(name)}
    </div>
  }
  function input(name, label, hint, props) {
    const id = `vt-${name}`
    return <div className="directory-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} autoComplete="off" disabled={busy} aria-invalid={!!errors[name]} {...props} {...register(name)} />
      {errors[name] ? fieldError(name) : hint && <small>{hint}</small>}
    </div>
  }

  return <DirectoryDialog title={title} onClose={onClose} busy={busy} actionLabel={busy ? 'Saving…' : 'Save'}
    onSubmit={handleSubmit(values => mutation.mutate(isOverride ? { ...values, id: editing?.id, doctorName } : values))}>
    {mutation.isError && !Object.keys(errors).length && <p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
    {isOverride && !editing && <>
      <p className="vt-note">An override replaces the clinic default for one doctor and visit type.</p>
      <div className="directory-form-grid">
        {select('doctorId', 'Doctor', doctors.map(doctor => ({ value: doctor.id, label: doctor.name })))}
        {select('type', 'Visit type', visitTypes.map(item => ({ value: item.id, label: item.label })), changeType)}
      </div>
    </>}
    <label className="vt-switch"><input type="checkbox" role="switch" disabled={busy} {...register('isEnabled')} />Can be selected when booking</label>
    <div className="directory-form-grid">
      {input('duration', 'Duration (minutes)', null, { inputMode: 'numeric' })}
      {select('charge', 'Charge', [{ value: 'free', label: 'Free' }, { value: 'price', label: 'Set a price' }])}
    </div>
    {charge === 'price' && input('price', 'Price', null, { inputMode: 'decimal' })}
    {type.daysField && input('days', type.daysField, type.daysHint, { inputMode: 'numeric' })}
  </DirectoryDialog>
}
