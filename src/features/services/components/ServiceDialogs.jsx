import {useForm,useWatch} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import useServiceMutation from '../hooks/useServiceMutation'
import {serviceSchema,priceSchema,saveService,saveServicePrice,setServiceActive,deleteService,cancelServicePrice} from '../services/servicesService'
import {today,finalPrice,money,dateLabel,currentPrice} from '../constants/servicesData'

export function ServiceForm({directory,service,onClose,onSaved}){
  const form=useForm({resolver:zodResolver(serviceSchema),defaultValues:{code:service?.code??'',name:service?.name??'',nameAr:service?.nameAr??'',duration:service?.duration??15,specialtyId:service?.specialtyId??''}})
  const mutation=useServiceMutation(saveService,{onSuccess:onSaved,setError:form.setError})
  return <DirectoryDialog title={service?'Edit service':'Add service'} width={640} onClose={onClose} onSubmit={form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate({id:service?.id,values})})} actionLabel="Save" busy={mutation.isPending}>
    <div className="directory-form-grid"><DirectoryField control={form.control} name="code" label="Code" hint="Unique inside your clinic." autoFocus/><DirectoryField control={form.control} name="duration" label="Duration (minutes)" type="number" min="1" max="1440"/></div>
    <div className="directory-form-grid"><DirectoryField control={form.control} name="name" label="Name (English)"/><DirectoryField control={form.control} name="nameAr" label="Name (Arabic)"/></div>
    <DirectoryField control={form.control} name="specialtyId" label="Specialty (optional)" options={[{value:'',label:'Any specialty'},...directory.specialties.filter(item=>item.isEnabled||item.id===service?.specialtyId).map(item=>({value:item.id,label:item.name}))]} hint="Optional. Used for search and booking when the service belongs to one specialty."/>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
function Section({icon,title,hint}){return <div className="service-form-section"><span><DirectoryIcon name={icon}/></span><div><strong>{title}</strong>{hint&&<small>{hint}</small>}</div></div>}
export function PriceForm({directory,service,record,special=false,reuse=false,branchId='',doctorId='',onClose,onSaved}){
  const base=currentPrice(service),form=useForm({resolver:zodResolver(priceSchema),defaultValues:{amount:record?.amount??base?.amount??'',discountType:record?.discountType??(!special?base?.discountType:undefined)??'none',discount:record?.discount??(!special?base?.discount:undefined)??0,branchId:record?.branchId??branchId,doctorId:record?.doctorId??doctorId,from:record&&!reuse&&record.from>today()?record.from:today(),to:reuse?'':record?.to??''}})
  const values=useWatch({control:form.control}),editing=!!record&&!reuse&&record.from>today()
  const mutation=useServiceMutation(saveServicePrice,{onSuccess:onSaved,setError:form.setError})
  const doctors=directory.doctors.filter(doctor=>doctor.isActive&&directory.users.some(user=>user.id===doctor.userId&&user.isActive&&(!values.branchId||user.branches.includes(directory.branches.find(branch=>branch.id===values.branchId)?.name))))
  const title=reuse?'Use this price again':special?'Add special price':base?'Change price':'Set price'
  const numeric={amount:Number(values.amount)||0,discountType:values.discountType,discount:Number(values.discount)||0}
  let after=null
  if(values.to&&/^\d{4}-\d{2}-\d{2}$/.test(values.to)){const next=new Date(values.to+'T12:00:00');next.setDate(next.getDate()+1);if(!Number.isNaN(next.getTime()))after=currentPrice(service,values.branchId,values.doctorId,`${next.getFullYear()}-${String(next.getMonth()+1).padStart(2,'0')}-${String(next.getDate()).padStart(2,'0')}`)}
  return <DirectoryDialog sheet title={<span className="service-dialog-title">{title}: {service.name}<small>Clinic price · {base?'Now '+money(finalPrice(base)):'No price yet'}</small></span>} onClose={onClose} onSubmit={form.handleSubmit(input=>{if(!mutation.isPending)mutation.mutate({serviceId:service.id,id:editing?record.id:undefined,special,values:input})})} actionLabel="Save price" busy={mutation.isPending}>
    {special&&<><Section icon="serviceScope" title="Who is it for?" hint="Choose a branch, a doctor, or both."/><div className="directory-form-grid"><DirectoryField control={form.control} name="branchId" label="Branch (optional)" disabled={editing} options={[{value:'',label:'All branches'},...directory.branches.filter(item=>item.isActive).map(item=>({value:item.id,label:item.name}))]}/><DirectoryField control={form.control} name="doctorId" label="Doctor (optional)" disabled={editing} options={[{value:'',label:'All doctors'},...doctors.map(item=>({value:item.id,label:directory.users.find(user=>user.id===item.userId).name}))]}/></div><hr/></>}
    <Section icon="serviceTag" title="Price and discount"/>
    <DirectoryField control={form.control} name="amount" label={special||base?'Price':'Clinic price'} type="number" min="0" step="0.01"/>
    <div className={values.discountType==='none'?'':'directory-form-grid'}><DirectoryField control={form.control} name="discountType" label="Discount" options={[{value:'none',label:'No discount'},{value:'percent',label:'Percentage (%)'},{value:'fixed',label:'Fixed amount'}]}/>{values.discountType!=='none'&&<DirectoryField control={form.control} name="discount" label={values.discountType==='percent'?'Percentage':'Amount'} type="number" min="0" max={values.discountType==='percent'?100:undefined} step="0.01"/>}</div>
    <hr/><Section icon="serviceCalendar" title="When it applies"/>
    <div className="directory-form-grid"><DirectoryField control={form.control} name="from" label="Valid from" type="date" min={today()}/><DirectoryField control={form.control} name="to" label="Valid to (optional)" type="date" min={values.from||today()} hint="The last day. Leave empty if it doesn’t end."/></div>
    <div className="service-price-summary"><div><span>Final price</span><strong>{money(finalPrice(numeric))}</strong></div>{values.discountType!=='none'&&<small>Before discount: {money(numeric.amount)}</small>}{values.to&&<small>After {dateLabel(values.to)}, {after?'the price is '+money(finalPrice(after))+'.':special?'the clinic price applies.':'no price is set unless another price applies.'}</small>}<small>Invoices already issued keep their price.</small></div>
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
export function ServiceConfirm({service,action,record,onClose,onSaved}){
  const mutation=useServiceMutation(action==='delete'?deleteService:action==='cancel'||action==='remove'?cancelServicePrice:setServiceActive,{onSuccess:onSaved})
  const title=action==='cancel'?'Cancel this planned price?':action==='remove'?'Remove this special price?':`${action==='delete'?'Delete':service.isActive?'Deactivate':'Activate'} ${service.name}?`
  const description=action==='cancel'?'This planned price will not take effect. The current price stays.':action==='remove'?'The clinic price will be used where this special price applied. Existing invoices keep their price.':action==='delete'?'This service has no prices or records. It will be removed from your clinic.':service.isActive?'It won’t be offered for new bookings. Existing invoices and price history stay as they are.':'This service will be available again for new bookings.'
  return <DirectoryDialog title={title} width={480} onClose={onClose} busy={mutation.isPending} danger={action!=='status'||service.isActive} actionLabel={action==='cancel'?'Cancel price':action==='remove'?'Remove special price':action==='delete'?'Delete':service.isActive?'Deactivate':'Activate'} onSubmit={event=>{event.preventDefault();if(!mutation.isPending)mutation.mutate(action==='cancel'||action==='remove'?{serviceId:service.id,id:record.id,remove:action==='remove'}:action==='delete'?{id:service.id}:{id:service.id,isActive:!service.isActive})}}>
    <p>{description}</p>{mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
