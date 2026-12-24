export const today=()=>{const date=new Date();return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`}
export const money=value=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(value)
export const dateLabel=value=>value?new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric'}).format(new Date(value+'T12:00:00')):'No end date'
export const finalPrice=price=>Math.round(Math.max(0,price.amount-(price.discountType==='percent'?price.amount*price.discount/100:price.discountType==='fixed'?price.discount:0))*100)/100
export const scopeKey=price=>`${price.branchId||''}:${price.doctorId||''}`
export function currentPrice(service,branchId='',doctorId='',date=today()){
  return service.prices.filter(price=>!price.cancelled&&price.branchId===branchId&&price.doctorId===doctorId&&price.from<=date&&(!price.to||price.to>=date)&&(!price.removedOn||date<price.removedOn))
    .sort((a,b)=>b.from.localeCompare(a.from)||b.createdAt.localeCompare(a.createdAt)||service.prices.indexOf(b)-service.prices.indexOf(a))[0]??null
}
export function resolveServicePrice(service,branchId='',doctorId='',date=today()){
  if(!service.isActive)return null
  for(const [branch,doctor] of [...(doctorId&&branchId?[[branchId,doctorId]]:[]),...(doctorId?[['',doctorId]]:[]),...(branchId?[[branchId,'']]:[]),['','']]){
    const price=currentPrice(service,branch,doctor,date);if(price)return price
  }
  return null
}
export const nextPrices=(service)=>service.prices.filter(price=>!price.cancelled&&!price.removedOn&&price.from>today()).sort((a,b)=>a.from.localeCompare(b.from))
export function oldPrices(service,date=today()){
  return service.prices.flatMap(price=>{
    if(price.cancelled)return []
    const later=service.prices.filter(other=>other.id!==price.id&&!other.cancelled&&!other.removedOn&&!other.to&&scopeKey(other)===scopeKey(price)&&other.from>price.from&&other.from<=date).sort((a,b)=>a.from.localeCompare(b.from))[0]
    let end=price.to
    for(const boundary of [price.removedOn,later?.from].filter(Boolean)){const previous=new Date(boundary+'T12:00:00Z');previous.setUTCDate(previous.getUTCDate()-1);const value=previous.toISOString().slice(0,10);if(!end||value<end)end=value}
    return end&&end<date?[{...price,to:end}]:[]
  })
}
export function hydrateServices(directory){
  if(directory.servicesVersion)return directory
  const north=directory.branches.find(branch=>branch.name==='Northgate')?.id??''
  const definitions=[['cbc','LAB-CBC','Complete blood count','صورة دم كاملة','',10,180],['cryo','CRYO','Cryotherapy session','جلسة علاج بالتبريد','derm',20,520],['ecg','ECG','ECG','رسم القلب','card',15,300],['ortho','ORTHO-ADJ','Orthodontic adjustment','ضبط تقويم الأسنان','ortho-d',30,600],['dressing','DRS','Wound dressing','تغيير ضمادة','',15,150]]
  const price=(id,amount,extra={})=>({id,amount,discountType:'none',discount:0,branchId:'',doctorId:'',from:'2025-12-23',to:'',createdAt:'2025-12-23T09:00:00.000Z',...extra})
  directory.services??=definitions.map(([id,code,name,nameAr,specialtyId,duration,amount])=>({id,code,name,nameAr,specialtyId,duration,isActive:true,usageCount:1,history:[{id:'created-'+id,action:'Created',detail:`Service ${code} “${name}” created`,at:'2025-12-23T09:00:00.000Z',actor:'Rana Adel'}],prices:[price(id+'-base',amount)]}))
  const cbc=directory.services.find(item=>item.id==='cbc')
  if(cbc){cbc.prices[0].to='2026-12-19';cbc.prices.push(price('cbc-current',180,{from:'2026-12-20',to:'2027-01-04',discountType:'percent',discount:10}),price('cbc-next',180,{from:'2027-01-05'}))}
  for(const [id,amount] of [['cbc',150],['cryo',450],['ecg',330]])if(north)directory.services.find(item=>item.id===id)?.prices.push(price(id+'-north',amount,{branchId:north}))
  const doctor=directory.doctors.find(item=>item.id==='youssef-amin')
  if(doctor)directory.services.find(item=>item.id==='ortho')?.prices.push(price('ortho-doctor',700,{doctorId:doctor.id}))
  for(const specialty of directory.specialties)specialty.serviceCount=directory.services.filter(service=>service.specialtyId===specialty.id).length
  directory.servicesVersion=1
  return directory
}
