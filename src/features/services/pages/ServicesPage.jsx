import {useState} from 'react'
import {Link} from 'react-router-dom'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import PermissionGuard from '../../auth/components/PermissionGuard'
import usePermission from '../../auth/hooks/usePermission'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import useClinicDirectoryQuery from '../../../shared/hooks/useClinicDirectoryQuery'
import {currentPrice,resolveServicePrice,finalPrice,money,today} from '../constants/servicesData'
import {ServiceForm,PriceForm,ServiceConfirm} from '../components/ServiceDialogs'
import {ServiceMenu,ServiceHistory,ScopeLabel,Discount,ServiceEmpty} from '../components/ServiceShared'
import '../styles/services.css'

export default function ServicesPage(){
  const query=useClinicDirectoryQuery(),data=query.data,canManage=usePermission(PERMISSIONS.servicesManage),canPrice=usePermission(PERMISSIONS.pricesManage)
  const [tab,setTab]=useState('services'),[search,setSearch]=useState(''),[branch,setBranch]=useState(''),[doctor,setDoctor]=useState(''),[dialog,setDialog]=useState(null)
  const rows=(data?.services??[]).filter(service=>`${service.code} ${service.name} ${service.nameAr}`.toLowerCase().includes(search.toLowerCase()))
  const doctors=data?.doctors.filter(item=>item.isActive&&data.users.some(user=>user.id===item.userId&&user.isActive&&(!branch||user.branches.includes(data.branches.find(item=>item.id===branch)?.name))))??[]
  const close=()=>setDialog(null)
  return <DirectoryShell activeItem="services" title="Services and prices" className="services-workspace" search={search} onSearchChange={setSearch}>
    <header className="directory-page-header"><div><h1>Services and prices</h1><p>The services your clinic offers, and what each one costs.</p></div><PermissionGuard permission={PERMISSIONS.servicesManage}><ClinicButton variant="primary" size="medium" onClick={()=>setDialog({kind:'service'})}><DirectoryIcon name="specialtyPlus"/>Add service</ClinicButton></PermissionGuard></header>
    {query.isPending?<p role="status">Loading…</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<section className="service-main-card">
      <nav className="service-tabs" aria-label="Services and prices"><button aria-current={tab==='services'?'page':undefined} onClick={()=>setTab('services')}><DirectoryIcon name={tab==='services'?'servicePrices':'serviceServices'}/>Services <span>{data.services.length}</span></button><button aria-current={tab==='history'?'page':undefined} onClick={()=>setTab('history')}><DirectoryIcon name={tab==='history'?'serviceHistoryActive':'serviceHistory'}/>History</button></nav>
      <div className="service-tab-body">{tab==='history'?<ServiceHistory services={[...data.services,...(data.serviceArchive??[])]}/>:<>
        <div className="service-filter-bar"><label className="directory-search"><DirectoryIcon name="search"/><input aria-label="Search services" placeholder="Search services" value={search} onChange={event=>setSearch(event.target.value)}/></label><strong>Show the price at</strong><div className="service-filter-select"><ClinicSelect aria-label="Branch" value={branch} onChange={event=>{setBranch(event.target.value);setDoctor('')}} options={[{value:'',label:'Any branch'},...data.branches.filter(item=>item.isActive).map(item=>({value:item.id,label:item.name}))]} indicator={<DirectoryIcon name="down"/>}/></div><strong>with</strong><div className="service-filter-select service-doctor-filter"><ClinicSelect aria-label="Doctor" value={doctor} onChange={event=>setDoctor(event.target.value)} options={[{value:'',label:'Any doctor'},...doctors.map(item=>({value:item.id,label:data.users.find(user=>user.id===item.userId).name}))]} indicator={<DirectoryIcon name="down"/>}/></div></div>
        {rows.length?<div className="service-table-scroll"><table className="directory-table service-table"><colgroup>{[29,18,16,22,15].map(width=><col key={width} style={{width:width+'%'}}/>)}</colgroup><thead><tr>{['Service',branch||doctor?'Price here':'Clinic price','Discount','Special prices','Actions'].map(label=><th key={label}>{label}</th>)}</tr></thead><tbody>{rows.map(service=>{
          const price=branch||doctor?resolveServicePrice(service,branch,doctor):currentPrice(service)
          const special=service.prices.filter(item=>!item.cancelled&&!item.removedOn&&(item.branchId||item.doctorId)&&item.from<=today()&&(!item.to||item.to>=today())&&currentPrice(service,item.branchId,item.doctorId)?.id===item.id)
          return <tr key={service.id} data-service-id={service.id}><td><Link className="service-name" to={'/clinic/services/'+service.id}>{service.name}</Link><small>{data.specialties.find(item=>item.id===service.specialtyId)?.name??'All specialties'} · {service.duration} min{!service.isActive?' · Inactive':''}</small></td>
            <td>{price?<><strong>{money(finalPrice(price))}</strong>{price.discountType!=='none'&&<small>Before discount: {money(price.amount)}</small>}</>:<PermissionGuard permission={PERMISSIONS.pricesManage} fallback="No price yet"><ClinicButton disabled={!service.isActive} onClick={()=>setDialog({kind:'price',service})}>Set price</ClinicButton></PermissionGuard>}</td><td><Discount price={price}/></td>
            <td>{special.length?special.map(item=><span className="service-special-chip" key={item.id}><ScopeLabel price={item} directory={data}/><b>{money(finalPrice(item))}</b></span>):<small>Same price everywhere</small>}</td>
            <td><div className="service-row-actions"><Link className="clinic-button" to={'/clinic/services/'+service.id}>Open</Link>{(canManage||canPrice)&&<ServiceMenu items={[...(canPrice?[{label:price?'Change price':'Set price',disabled:!service.isActive,onClick:()=>setDialog({kind:'price',service})},{label:'Add special price',disabled:!service.isActive,onClick:()=>setDialog({kind:'price',service,special:true})}]:[]),...(canManage?[{label:service.isActive?'Deactivate':'Activate',onClick:()=>setDialog({kind:'status',service})}]:[])]}/>}</div></td>
          </tr>
        })}</tbody></table></div>:<ServiceEmpty title={data.services.length?'No matches':'No services yet'} hint={data.services.length?'Try a different search.':'Add a service, then set its clinic price.'} onAdd={!data.services.length?()=>setDialog({kind:'service'}):undefined}/>}
      </>}</div>
    </section>}
    {dialog?.kind==='service'&&data&&<PermissionGuard permission={PERMISSIONS.servicesManage}><ServiceForm directory={data} onClose={close} onSaved={close}/></PermissionGuard>}
    {dialog?.kind==='price'&&data&&<PermissionGuard permission={PERMISSIONS.pricesManage}><PriceForm directory={data} service={dialog.service} special={dialog.special} branchId={dialog.special?branch:''} doctorId={dialog.special?doctor:''} onClose={close} onSaved={close}/></PermissionGuard>}
    {dialog?.kind==='status'&&<PermissionGuard permission={PERMISSIONS.servicesManage}><ServiceConfirm service={dialog.service} action="status" onClose={close} onSaved={close}/></PermissionGuard>}
  </DirectoryShell>
}

