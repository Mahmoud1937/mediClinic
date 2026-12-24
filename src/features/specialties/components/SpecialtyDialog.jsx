import {useEffect,useId,useRef,useState} from 'react'
import {useForm,Controller} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {specialtySelectionSchema} from '../schema/specialtySchema'
import {isSpecialtyAdded} from '../constants/specialtyCatalog'
import useSpecialtyMutation from '../hooks/useSpecialtyMutation'

function SpecialtyPicker({catalog,value,onChange,error,t,disabled}){
  const [search,setSearch]=useState(''),[open,setOpen]=useState(false),[active,setActive]=useState(0)
  const id=useId(),input=useRef(null),options=catalog.filter(item=>`${item.name} ${item.nameAr} ${item.code}`.toLowerCase().includes(search.trim().toLowerCase()))
  useEffect(()=>{const frame=requestAnimationFrame(()=>{input.current?.focus();setOpen(true)});return()=>cancelAnimationFrame(frame)},[])
  function toggle(item){onChange(value.includes(item.id)?value.filter(id=>id!==item.id):[...value,item.id]);input.current?.focus();setOpen(true)}
  function keyDown(event){
    if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
      event.preventDefault();setOpen(true)
      setActive(current=>event.key==='Home'?0:event.key==='End'?Math.max(0,options.length-1):Math.max(0,Math.min(options.length-1,current+(event.key==='ArrowDown'?1:-1))))
    }else if(event.key==='Enter'){event.preventDefault();if(open&&options[active])toggle(options[active]);else setOpen(true)}
    else if(event.key==='Escape'&&open){event.preventDefault();event.stopPropagation();setOpen(false)}
    else if(event.key==='Tab')setOpen(false)
    else if(event.key==='Backspace'&&!search&&value.length)onChange(value.slice(0,-1))
  }
  return <div className="specialty-combobox" onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setOpen(false)}}>
    <label htmlFor={id}>{t('specialties')}</label><div className="specialty-picker-anchor">
      <div className={`specialty-search-field${error?' is-invalid':''}`} onClick={()=>{if(!disabled){input.current?.focus();setOpen(true)}}}>
        <DirectoryIcon name="specialtySearch"/><div className="specialty-chosen">{value.map(selected=>{const item=catalog.find(item=>item.id===selected);return item&&<span className="specialty-chip" key={item.id}>{item.name}<button type="button" aria-label={`${t('remove')} ${item.name}`} disabled={disabled} onClick={event=>{event.stopPropagation();toggle(item)}}><DirectoryIcon name="specialtyRemove"/></button></span>})}
          <input ref={input} id={id} role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={id+'-options'} aria-activedescendant={open&&options[active]?id+'-'+options[active].id:undefined} aria-invalid={!!error} aria-describedby={id+'-hint'} placeholder={t('search')} value={search} disabled={disabled} autoFocus autoComplete="off" onFocus={()=>setOpen(true)} onChange={event=>{setSearch(event.target.value);setActive(0);setOpen(true)}} onKeyDown={keyDown}/>
        </div><button type="button" className="specialty-picker-toggle" aria-label={t('specialties')} aria-expanded={open} disabled={disabled} onClick={event=>{event.stopPropagation();setOpen(current=>!current)}}><DirectoryIcon name="specialtyDown"/></button>
      </div>
      {open&&<div className="specialty-dropdown" role="listbox" aria-label={t('specialties')} aria-multiselectable="true" id={id+'-options'}>{options.length?options.map((item,index)=><button key={item.id} id={id+'-'+item.id} type="button" role="option" aria-selected={value.includes(item.id)} className={active===index?'is-highlighted':''} disabled={disabled} onMouseEnter={()=>setActive(index)} onMouseDown={event=>event.preventDefault()} onClick={()=>toggle(item)}><span><strong>{item.name}</strong>{item.nameAr&&<small lang="ar" dir="auto">{item.nameAr}</small>}</span>{value.includes(item.id)&&<DirectoryIcon name="specialtyCheck"/>}</button>):<p role="status">{t(catalog.length?'noResults':'noDisabled')}</p>}</div>}
    </div><small id={id+'-hint'} className={error?'directory-field-error':''}>{error??t('selectionHint')}</small>
  </div>
}
export default function SpecialtyDialog({directory,specialty,arabic,t,onClose,onSaved}){
  const disabling=!!specialty?.isEnabled
  const form=useForm({resolver:zodResolver(specialtySelectionSchema(t)),defaultValues:{specialtyIds:[],isEnabled:true}})
  const mutation=useSpecialtyMutation(onSaved,form.setError,{batch:!specialty})
  const count=specialty?directory.doctors.filter(doctor=>doctor.isActive&&doctor.specialtyId===specialty.id).length:0
  const name=specialty?(arabic?specialty.nameAr||specialty.name:specialty.name):''
  const submit=specialty?event=>{event.preventDefault();if(!mutation.isPending)mutation.mutate({specialtyId:specialty.id,isEnabled:!specialty.isEnabled})}:form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate(values)})
  return <DirectoryDialog title={specialty?`${t(disabling?'disable':'enable')} ${name}?`:t('enableTitle')} width={specialty?480:560} onClose={onClose} onSubmit={submit}
    actionLabel={mutation.isPending?t('saving'):t(specialty?disabling?'disable':'enable':'save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending} danger={disabling}>
    {specialty?<><p>{t(disabling?'disableBody':'activateBody')}</p>{disabling&&count>0&&<div className="directory-alert"><DirectoryIcon name="warning"/><div><strong>{count} {t(count===1?'doctorStays':'doctorsStay')}</strong><p>{t('profilesStay')}</p></div></div>}</>:<>
      <Controller control={form.control} name="specialtyIds" render={({field,fieldState})=><SpecialtyPicker catalog={directory.specialties.filter(item=>!isSpecialtyAdded(item))} value={field.value} onChange={field.onChange} error={fieldState.error?.message} t={t} disabled={mutation.isPending}/>}/>
      <div className="specialty-active-field"><Controller control={form.control} name="isEnabled" render={({field})=><label className="specialty-active-switch"><input type="checkbox" role="switch" aria-label={t('active')} checked={field.value} disabled={mutation.isPending} onChange={event=>field.onChange(event.target.checked)}/><span className="specialty-switch-track" aria-hidden="true">{field.value?<DirectoryIcon name="specialtySwitchOn"/>:<span/>}</span>{t('active')}</label>}/><small>{t('activeHelp')}</small></div>
    </>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
