import {useId} from 'react'
import {Controller} from 'react-hook-form'
import ClinicSelect from './ClinicSelect'
import DirectoryIcon from './DirectoryIcon'

export default function DirectoryField({control,name,label,options,hint,textarea=false,disabled=false,...props}){
  const id=useId()
  return <Controller control={control} name={name} render={({field,fieldState})=><div className={`directory-field${disabled?' is-disabled':''}`}>
    <label htmlFor={id}>{label}</label>
    {options?<div className={`directory-select-field${fieldState.error?' is-invalid':''}`}><ClinicSelect id={id} name={field.name} value={field.value} onChange={field.onChange} onBlur={field.onBlur} options={options} disabled={disabled}
      aria-invalid={!!fieldState.error} aria-describedby={hint||fieldState.error?`${id}-help`:undefined} indicator={<DirectoryIcon name="down"/>}/></div>
      :textarea?<textarea {...field} id={id} disabled={disabled} aria-invalid={!!fieldState.error} aria-describedby={hint||fieldState.error?`${id}-help`:undefined} {...props}/>
      :<input {...field} id={id} disabled={disabled} aria-invalid={!!fieldState.error} aria-describedby={hint||fieldState.error?`${id}-help`:undefined} {...props}/>}
    {(fieldState.error||hint)&&<small id={`${id}-help`} className={fieldState.error?'directory-field-error':''}>{fieldState.error?.message??hint}</small>}
  </div>}/>
}
