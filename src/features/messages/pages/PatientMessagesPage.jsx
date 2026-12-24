import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {PatientBadge} from '../../patients/components/PatientShared'
import {flattenMessages,sendDueMessages} from '../services/messagesService'
import useMessages,{useMessageMutation} from '../hooks/useMessages'
import SendMessageDialog from '../components/SendMessageDialog'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {messageAssets} from '../constants/messageAssets'
import '../styles/messages.css'

const Icon=({name})=><span className="directory-icon" aria-hidden="true"><img src={messageAssets[name]} alt=""/></span>
function MessageStatus({message}){return <PatientBadge tone={{Pending:'info',Sent:'good',Failed:'critical',Cancelled:'neutral'}[message.status]}>{message.status==='Sent'&&<DirectoryIcon name="goodDot"/>}{message.status}</PatientBadge>}
function displayDate(value){if(!value)return '—';const date=new Date(value);return /^\d{4}-/.test(value)&&!Number.isNaN(date.getTime())?new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(date):value}
export default function PatientMessagesPage(){
  const {i18n}=useTranslation(),ar=i18n.language.startsWith('ar'),t=(en,arabic)=>ar?arabic:en,query=useMessages()
  const [search,setSearch]=useState(''),[status,setStatus]=useState('All'),[type,setType]=useState('All'),[channel,setChannel]=useState('All'),[days,setDays]=useState('30')
  const [recipientType,setRecipientType]=useState('all'),[page,setPage]=useState(0),[dialog,setDialog]=useState(null),[descending,setDescending]=useState(true),[now]=useState(Date.now)
  const records=query.data,messages=records?flattenMessages(records):[],due=messages.filter(item=>item.status==='Pending'&&(!item.scheduledAt||Date.parse(item.scheduledAt)<=now))
  const send=useMessageMutation(sendDueMessages,()=>setDialog(null))
  const date=item=>{const iso=item.scheduledAt??item.at;return /^\d{4}-/.test(iso??'')?iso:(records.appointments.find(appointment=>appointment.id===item.appointmentId)?.date??'2026-12-15')}
  const name=item=>item.recipientType==='staff'?item.recipientName:records.patients.find(patient=>patient.id===item.patientId)?.name
  const rows=messages.filter(item=>(recipientType==='all'||item.recipientType===recipientType)&&(status==='All'||item.status===status)&&(type==='All'||item.title===type)&&(channel==='All'||item.channel===channel)&&(days==='all'||Date.parse(date(item))>=now-Number(days)*86400000)&&`${name(item)} ${item.recipient} ${item.text}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b)=>date(a).localeCompare(date(b))*(descending?-1:1))
  const current=Math.min(page,Math.max(0,Math.ceil(rows.length/10)-1))
  function filter(set,value){set(value);setPage(0)}
  function changeGroup(value){filter(setRecipientType,value);setType('All')}
  function clear(){setSearch('');setStatus('All');setType('All');setChannel('All');setDays('30');setPage(0)}
  const recipientCell=item=>item.recipientType==='staff'?<PermissionGuard permission={PERMISSIONS.usersRead} fallback={<strong className="directory-name">{name(item)}</strong>}><Link className="directory-name" to={'/clinic/users/'+item.staffId}>{name(item)}</Link></PermissionGuard>:<Link className="directory-name" to={'/clinic/patients/'+item.patientId}>{name(item)}</Link>
  return <DirectoryShell title={t('Messages','الرسائل')} activeItem="messages" iconAssets={{messages:messageAssets.active}} className="messages-workspace message-list-workspace" search={search} onSearchChange={value=>filter(setSearch,value)}>
    <header className="directory-page-header"><div><h1>{t('Messages','الرسائل')}</h1><p>{t('Messages sent to patients and staff, and whether they arrived.','رسائل المرضى والموظفين وحالة وصولها.')}</p></div><div className="directory-actions">
      <Link className="clinic-button clinic-button-medium" to="/clinic/messages/settings"><Icon name="settings"/>{t('Message settings','إعدادات الرسائل')}</Link>
      <ClinicButton size="medium" onClick={()=>setDialog('send')}><Icon name="mail"/>{t('Send message','إرسال رسالة')}</ClinicButton>
      <ClinicButton variant="primary" size="medium" disabled={!due.length} onClick={()=>setDialog('due')}><Icon name="send"/>{t('Send due messages','إرسال الرسائل المستحقة')} ({due.length})</ClinicButton>
    </div></header>
    {query.isPending?<p role="status">Loading…</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<>
      <div className="message-stats">{['Pending','Sent','Failed','Cancelled'].map((value,index)=><button key={value} onClick={()=>filter(setStatus,value)}><span><Icon name={['pending','sent','failed','cancelled'][index]}/>{value}</span><strong>{messages.filter(item=>item.status===value).length}</strong><small>{value==='Pending'?due.length+' due now':value==='Failed'?'need follow-up':value==='Cancelled'?'no longer relevant':' '}</small></button>)}</div>
      <section className="message-filter-panel"><nav className="message-recipient-tabs" aria-label="Message recipients">{[['all','All'],['patient','Patients'],['staff','Staff']].map(([value,label])=><button type="button" key={value} aria-current={recipientType===value?'page':undefined} onClick={()=>changeGroup(value)}>{label}<span>{messages.filter(item=>value==='all'||item.recipientType===value).length}</span></button>)}</nav>
        <div className="message-filters"><label className="directory-search"><DirectoryIcon name="search"/><input aria-label="Search messages" placeholder="Search name, address or text" value={search} onChange={event=>filter(setSearch,event.target.value)}/></label>
          {[[status,setStatus,[{value:'All',label:'All statuses'},'Pending','Sent','Failed','Cancelled'],'Status'],...(recipientType==='staff'?[]:[[type,setType,[{value:'All',label:'All types'},...new Set(messages.map(item=>item.title))],'Type']]),[channel,setChannel,[{value:'All',label:'All channels'},'WhatsApp','SMS','Email'],'Channel'],[days,setDays,[{value:'30',label:'Within 30 days'},{value:'7',label:'Within 7 days'},{value:'all',label:'All time'}],'Date range']].map(([value,set,options,label])=><div className="directory-filter" key={label}><ClinicSelect aria-label={label} value={value} options={options} onChange={event=>filter(set,event.target.value)} indicator={<DirectoryIcon name="down"/>}/></div>)}
        </div>
      </section>
      <section className="directory-table-panel message-table-panel">{rows.length?<><div className="directory-table-scroll"><table className="directory-table patient-table message-table"><colgroup>{[180,190,270,200,180,106].map((width,index)=><col key={index} style={{width:width/1126*100+'%'}}/>)}</colgroup><thead><tr><th><button onClick={()=>setDescending(!descending)}>When</button></th>{['Recipient','Message','Channel and address','Status','Actions'].map(label=><th key={label}>{label}</th>)}</tr></thead><tbody>
        {rows.slice(current*10,current*10+10).map(item=><tr key={item.id} data-message-id={item.id} data-recipient-type={item.recipientType}>
          <td>{displayDate(item.at)}<small>{item.status==='Pending'?item.scheduledAt?'Scheduled':'Due now':item.status}</small></td>
          <td>{recipientCell(item)}<small>{item.recipientType==='staff'?'Staff member':'Patient'}</small></td>
          <td><strong>{item.title}</strong>{item.appointmentId?<small><Link to={'/clinic/appointments/'+item.appointmentId}>Appointment {records.appointments.find(appointment=>appointment.id===item.appointmentId)?.date}</Link></small>:<small>{item.createdBy||'—'}</small>}</td>
          <td>{item.channel}<small>{item.recipient||'No address'}</small></td><td><MessageStatus message={item}/>{item.error&&<small className="directory-field-error">{item.error}</small>}</td>
          <td><ClinicButton onClick={()=>setDialog(item)}>Open</ClinicButton></td>
        </tr>)}
      </tbody></table></div><footer className="message-pagination"><span>Showing {current*10+1}–{Math.min((current+1)*10,rows.length)} of {rows.length}</span>{rows.length>10&&<><ClinicButton disabled={!current} aria-label="Previous page" onClick={()=>setPage(current-1)}>‹</ClinicButton><span>{current+1}</span><ClinicButton disabled={(current+1)*10>=rows.length} aria-label="Next page" onClick={()=>setPage(current+1)}>›</ClinicButton></>}</footer></>:<div className="message-empty"><h2>{messages.length?'No matches':'No messages yet'}</h2><p>{messages.length?'Try a different search or clear the filters.':'Messages sent to patients and staff will appear here.'}</p>{!!messages.length&&<ClinicButton onClick={clear}>Clear filters</ClinicButton>}</div>}</section>
      {dialog==='send'&&<SendMessageDialog records={records} initialRecipientType={recipientType==='staff'?'staff':'patient'} onClose={()=>setDialog(null)} ar={ar}/>}
      {dialog==='due'&&<DirectoryDialog title={`Send ${due.length} due messages?`} width={520} onClose={()=>setDialog(null)} actionLabel="Send messages" busy={send.isPending} onSubmit={event=>{event.preventDefault();if(!send.isPending)send.mutate()}}><p>Only pending messages that are due now will be processed. Messages scheduled for later stay pending.</p>{send.isError&&<p role="alert">{getErrorMessage(send.error)}</p>}</DirectoryDialog>}
      {dialog&&typeof dialog==='object'&&<DirectoryDialog title={dialog.title} width={640} onClose={()=>setDialog(null)} cancelLabel="Close"><dl className="message-details">
        {[[dialog.recipientType==='staff'?'Staff member':'Patient',recipientCell(dialog)],['Channel',dialog.channel],['Sent to',dialog.recipient||'—'],['Status',<MessageStatus key="status" message={dialog}/>],['Queued',displayDate(dialog.at)],['Scheduled for',dialog.scheduledAt?displayDate(dialog.scheduledAt):'Immediately'],['Sent',displayDate(dialog.sentAt)],['Sent by',dialog.createdBy||'—']].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>{dialog.appointmentId&&<Link to={'/clinic/appointments/'+dialog.appointmentId}>Appointment</Link>}<div className="message-preview">{dialog.text}</div>{dialog.error&&<p className="directory-field-error">{dialog.error}</p>}<p className="directory-muted">The address is a snapshot taken when the message was queued, so later changes to the contact details don’t alter it.</p></DirectoryDialog>}
    </>}
  </DirectoryShell>
}
