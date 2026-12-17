import { Controller } from 'react-hook-form'
import AppointmentField from './AppointmentField'

export default function AppointmentFormField({ control, name, ...props }) {
  return <Controller control={control} name={name} render={({ field, fieldState }) => <AppointmentField {...props}
    name={field.name} value={field.value} onChange={field.onChange} onBlur={field.onBlur} inputRef={field.ref} error={fieldState.error?.message} />} />
}
