import {useId,useState} from 'react'
import {Link} from 'react-router-dom'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import usePermission from '../../auth/hooks/usePermission'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {sendMessage,validMessageAddress} from '../services/messagesService'
import {useMessageMutation,useMessageStaffRecipients} from '../hooks/useMessages'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {messageAssets} from '../constants/messageAssets'

export default function SendMessageDialog({records,onClose,ar,initialRecipientType='patient'}){
  const usersRead=usePermission(PERMISSIONS.usersRead),doctorsRead=usePermission(PERMISSIONS.doctorsRead),canStaff=usersRead||doctorsRead
  const [recipientType,setRecipientType]=useState(initialRecipientType==='staff'&&canStaff?'staff':'patient'),[search,setSearch]=useState(''),[recipientId,setRecipientId]=useState('')
  const [appointmentId,setAppointment]=useState(''),[channel,setChannel]=useState('WhatsApp'),[text,setText]=useState(''),[open,setOpen]=useState(false),[active,setActive]=useState(0),[error,setError]=useState('')
  const recipientInputId=useId(),listId=useId(),staff=recipientType==='staff',staffQuery=useMessageStaffRecipients(staff&&canStaff)
  const candidates=staff?staffQuery.data??[]:records.patients,recipient=candidates.find(item=>item.id===recipientId)
  const options=candidates.filter(item=>`${item.name} ${item.nameAr??''} ${staff?item.role:item.mrn+' '+item.phone+' '+(item.nationalId??'')}`.toLowerCase().includes(search.trim().toLowerCase())).slice(0,8)
  const mutation=useMessageMutation(sendMessage,onClose)
  const address=recipient?(channel==='Email'?recipient.email:recipient.phone):''
  function changeType(value){setRecipientType(value);setSearch('');setRecipientId('');setAppointment('');setChannel('WhatsApp');setOpen(false);setActive(0);setError('');mutation.reset()}
  function selectRecipient(item){setRecipientId(item.id);setSearch(item.name);setAppointment('');setOpen(false);setError('');setChannel(staff&&!validMessageAddress('WhatsApp',item.phone)&&validMessageAddress('Email',item.email)?'Email':'WhatsApp')}
  function keyDown(event){
    if(['ArrowDown','ArrowUp'].includes(event.key)){event.preventDefault();setOpen(true);setActive(current=>Math.max(0,Math.min(options.length-1,current+(event.key==='ArrowDown'?1:-1))))}
    else if(event.key==='Enter'&&open){event.preventDefault();if(options[active])selectRecipient(options[active])}
    else if(event.key==='Escape'&&open){event.preventDefault();event.stopPropagation();setOpen(false)}
    else if(event.key==='Tab')setOpen(false)
  }
  function submit(event){
    event.preventDefault();if(mutation.isPending)return
    if(!recipient){setError(staff?'Choose a doctor or staff member.':'Choose a patient.');return}
    if(!text.trim()){setError('Write a message.');return}
    if(!validMessageAddress(channel,address)){setError('No valid contact address for this channel. Choose another channel.');return}
    setError('');mutation.mutate(staff?{recipientType:'staff',staffId:recipient.id,channel,text}:{recipientType:'patient',patientId:recipient.id,appointmentId,channel,text})
  }
  return <DirectoryDialog sheet title={ar?'إرسال رسالة':'Send message'} width={560} onClose={onClose} actionLabel={<><span className="directory-icon" aria-hidden="true"><img src={messageAssets.send} alt=""/></span>{ar?'إرسال الآن':'Send now'}</>} cancelLabel={ar?'إلغاء':'Cancel'} busy={mutation.isPending} onSubmit={submit}>
    <div className="message-compose" data-recipient-type={recipientType}>
      <div className="message-field"><span>Send to</span><div className="message-recipient-switch" role="group" aria-label="Send to"><button type="button" aria-pressed={!staff} disabled={mutation.isPending} onClick={()=>changeType('patient')}>Patient</button><button type="button" aria-pressed={staff} disabled={!canStaff||mutation.isPending} onClick={()=>changeType('staff')}>Staff member</button></div></div>
      <div className="message-field"><label htmlFor={recipientInputId}>{staff?'Staff member':'Patient'}</label><div className="message-recipient-picker" onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setOpen(false)}}>
        <div className="message-recipient-input">{!recipient&&<DirectoryIcon name="search"/>}<input id={recipientInputId} name="recipientSearch" aria-label={staff?'Staff member':'Patient'} role="combobox" aria-autocomplete="list" aria-expanded={open&&!recipient} aria-controls={listId} aria-activedescendant={open&&options[active]?listId+'-'+options[active].id:undefined} value={search} disabled={mutation.isPending} placeholder={staff?'Search by name or role':'Search by name, MRN, phone or national ID'} autoComplete="off" onChange={event=>{setSearch(event.target.value);setRecipientId('');setAppointment('');setOpen(true);setActive(0);setError('')}} onFocus={()=>{if(search&&!recipient)setOpen(true)}} onKeyDown={keyDown}/></div>
        {open&&!recipient&&search.trim()&&<div className="message-recipient-options" role="listbox" id={listId} aria-label={staff?'Staff members':'Patients'}>{options.length?options.map((item,index)=><button key={item.id} id={listId+'-'+item.id} type="button" role="option" aria-selected={active===index} onMouseDown={event=>event.preventDefault()} onMouseEnter={()=>setActive(index)} onClick={()=>selectRecipient(item)}><strong>{item.name}</strong><small>{staff?item.role:item.mrn+' · '+(item.phone??'')}</small></button>):<p>{staff&&staffQuery.isPending?'Loading staff…':'No matches'}</p>}</div>}
      </div>{recipient&&staff&&<small>{recipient.role}</small>}</div>
      {staff&&staffQuery.isError&&<QueryErrorState error={staffQuery.error} onRetry={()=>staffQuery.refetch()}/>}
      {!staff&&<label className="message-field"><span>About appointment (optional)</span><div className="message-compose-select"><ClinicSelect name="appointmentId" aria-label="About appointment" value={appointmentId} disabled={!recipient||mutation.isPending} onChange={event=>setAppointment(event.target.value)} options={[{value:'',label:recipient?'No appointment':'Choose a patient first'},...records.appointments.filter(item=>item.patientId===recipientId).map(item=>({value:item.id,label:item.date+' · '+item.time}))]} indicator={<DirectoryIcon name="down"/>}/></div></label>}
      <div className={staff?'message-channel-field':'directory-form-grid'}><label className="message-field"><span>Channel</span><div className="message-compose-select"><ClinicSelect name="channel" aria-label="Channel" value={channel} disabled={mutation.isPending} onChange={event=>{setChannel(event.target.value);setError('');mutation.reset()}} options={staff?['WhatsApp','SMS','Email']:['WhatsApp','SMS']} indicator={<DirectoryIcon name="down"/>}/></div>{recipient&&<small>{address?'Goes to '+address:'No contact address on file for '+channel}</small>}</label>
        {!staff&&<label className="message-field"><span>Start from</span><div className="message-compose-select"><ClinicSelect aria-label="Start from" defaultValue="" disabled={mutation.isPending} onChange={event=>setText(event.target.value?`Hello ${recipient?.name??''}, ${event.target.value}`:'')} options={[{value:'',label:'Write my own'},{value:'please arrive 15 minutes early for your appointment.',label:'Please arrive early'},{value:'this is a reminder of your upcoming appointment.',label:'Appointment reminder'}]} indicator={<DirectoryIcon name="down"/>}/></div></label>}
      </div>
      <label className="message-field message-compose-text"><span>Message</span><textarea name="message" aria-label="Message" maxLength={500} placeholder="Write the message" value={text} disabled={mutation.isPending} onChange={event=>{setText(event.target.value);setError('')}}/><span className="message-compose-helper"><small>Up to 500 characters. {staff?'They see it':'The patient sees it'} exactly as written.</small><small>{text.length} / 500</small></span></label>
      {!staff&&<Link className="directory-text-link message-register-link" to="/clinic/patients/new">Can’t find them? Register new patient</Link>}
      {(error||mutation.isError)&&<p role="alert" className="directory-field-error">{error||getErrorMessage(mutation.error)}</p>}
    </div>
  </DirectoryDialog>
}
