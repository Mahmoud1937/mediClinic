import {Controller,useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {hoursSchema} from '../schema/branchSchema'
import {dayKeys,dayShort,dayNames,rangesOverlap} from '../constants/branchesData'
import useBranchMutation from '../hooks/useBranchMutation'
import {saveHours} from '../services/branchesService'

// Add (several days at once) or edit (one range) opening hours. Overlaps are checked here so the message can name the days.
export default function HoursDialog({branch,day,range,initialDay,arabic,t,onClose,onSaved}){
  const editing=!!range,i=arabic?1:0
  const form=useForm({resolver:zodResolver(hoursSchema(t,editing)),defaultValues:{days:editing?[day]:initialDay?[initialDay]:[],from:range?.from??'09:00',to:range?.to??'17:00',active:range?.active??true}})
  const mutation=useBranchMutation(saveHours,{setError:form.setError,onSuccess:onSaved})
  const submit=form.handleSubmit(values=>{
    if(mutation.isPending)return
    if(values.active){
      const days=editing?[day]:values.days,clash=days.filter(key=>branch.hours[key].some(item=>item.active&&item.id!==range?.id&&rangesOverlap(item,values)))
      if(clash.length)return form.setError('to',{type:'overlap',message:t('overlap',{days:clash.map(key=>dayNames[key][i]).join(arabic?'، ':', ')})})
    }
    mutation.mutate({branchId:branch.id,rangeId:range?.id,day,values})
  })
  const error=form.formState.errors
  return <DirectoryDialog title={editing?t('editHoursTitle',{day:dayNames[day][i]}):t('addHoursTitle')} width={560} onClose={onClose} onSubmit={submit} actionLabel={mutation.isPending?t('saving'):t('save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    {!editing&&<Controller control={form.control} name="days" render={({field})=><fieldset className="branch-days"><legend>{t('days')}</legend>
      <div role="group" className="branch-day-chips">{dayKeys.map(key=>{const on=field.value.includes(key)
        return <button type="button" key={key} className={on?'is-on':''} aria-pressed={on} onClick={()=>field.onChange(on?field.value.filter(item=>item!==key):[...field.value,key])}>{dayShort[key][i]}</button>})}</div>
      <small className={error.days?'directory-field-error':''}>{error.days?.message??t('daysHint')}</small></fieldset>}/>}
    <div className="directory-form-grid">
      <DirectoryField control={form.control} name="from" label={t('opens')} type="time" dir="ltr"/>
      <DirectoryField control={form.control} name="to" label={t('closes')} type="time" dir="ltr"/>
    </div>
    <Controller control={form.control} name="active" render={({field})=><label className="branch-switch"><input type="checkbox" role="switch" checked={field.value} onChange={event=>field.onChange(event.target.checked)}/><span><strong>{t('activeLabel')}</strong><small>{t('activeHint')}</small></span></label>}/>
    {mutation.isError&&!mutation.error?.fields&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
