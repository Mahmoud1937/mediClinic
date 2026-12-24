import {z} from 'zod'
import {updateClinicDirectory,directoryHistory} from '../../../shared/services/clinicDirectoryService'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import AppError from '../../../shared/utils/AppError'
import {today,scopeKey} from '../constants/servicesData'

const number=z.preprocess(value=>value===''?undefined:value,z.coerce.number().finite().min(0).max(10000000))
export const serviceSchema=z.object({code:z.string().trim().min(1,'Enter a code.').max(40).regex(/^[A-Za-z0-9_-]+$/,'Use letters, numbers, hyphens or underscores.'),name:z.string().trim().min(1,'Enter a name.').max(200),nameAr:z.string().trim().max(200),specialtyId:z.string(),duration:z.preprocess(value=>value===''?undefined:value,z.coerce.number().int().min(1).max(1440))})
const date=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value=>{const parsed=new Date(value+'T12:00:00Z');return !Number.isNaN(parsed.getTime())&&parsed.toISOString().slice(0,10)===value},'Choose a valid date.')
export const priceSchema=z.object({amount:number,discountType:z.enum(['none','percent','fixed']),discount:number,branchId:z.string(),doctorId:z.string(),from:date,to:z.union([z.literal(''),date])}).superRefine((value,ctx)=>{
  if(value.to&&value.to<value.from)ctx.addIssue({code:'custom',path:['to'],message:'The last day must be on or after the first day.'})
  if(value.discountType==='percent'&&value.discount>100||value.discountType==='fixed'&&value.discount>value.amount)ctx.addIssue({code:'custom',path:['discount'],message:'Discount cannot exceed the price.'})
})
function find(directory,id){const service=directory.services.find(item=>item.id===id);if(!service)throw new AppError('recordMissing');return service}
function audit(service,action,detail){service.history.unshift({...directoryHistory(action),detail})}
function countSpecialties(directory){for(const specialty of directory.specialties)specialty.serviceCount=directory.services.filter(service=>service.specialtyId===specialty.id).length}
export const saveService=({id,values})=>updateClinicDirectory(PERMISSIONS.servicesManage,directory=>{
  const fields=serviceSchema.parse(values)
  if(directory.services.some(item=>item.id!==id&&item.code.toLowerCase()===fields.code.toLowerCase()))throw new AppError('serviceCode',{code:'serviceCode'})
  const previous=id?find(directory,id):null
  if(fields.specialtyId&&!directory.specialties.some(item=>item.id===fields.specialtyId&&(item.isEnabled||previous?.specialtyId===item.id)))throw new AppError('specialtyDisabled',{specialtyId:'specialtyDisabled'})
  const service=previous??{id:crypto.randomUUID(),isActive:true,prices:[],history:[],usageCount:0}
  Object.assign(service,fields);audit(service,id?'Updated':'Created',`Service ${fields.code} “${fields.name}” ${id?'updated':'created'}`)
  if(!id)directory.services.push(service);countSpecialties(directory);return service
})
export const setServiceActive=({id,isActive})=>updateClinicDirectory(PERMISSIONS.servicesManage,directory=>{
  if(typeof isActive!=='boolean')throw new AppError('recordMissing')
  const service=find(directory,id);service.isActive=isActive;audit(service,isActive?'Activated':'Deactivated',`${service.code}: ${isActive?'Activated':'Deactivated'}`);return service
})
export const deleteService=({id})=>updateClinicDirectory(PERMISSIONS.servicesManage,directory=>{
  const service=find(directory,id)
  if(service.usageCount||service.prices.length)throw new AppError('serviceInUse')
  audit(service,'Deleted',`Service ${service.code} “${service.name}” deleted`);directory.serviceArchive??=[];directory.serviceArchive.push(service)
  directory.services=directory.services.filter(item=>item.id!==id);countSpecialties(directory);return service
})
export const saveServicePrice=({serviceId,id,special,values})=>updateClinicDirectory(PERMISSIONS.pricesManage,directory=>{
  const service=find(directory,serviceId),input=priceSchema.parse(values)
  if(!service.isActive)throw new AppError('serviceInactive')
  if(input.from<today())throw new AppError('pricePast',{from:'pricePast'})
  if(special&&!input.branchId&&!input.doctorId)throw new AppError('priceScope',{branchId:'priceScope'})
  if(!special&&(input.branchId||input.doctorId))throw new AppError('priceScope')
  const branch=input.branchId?directory.branches.find(item=>item.id===input.branchId&&item.isActive):null
  if(input.branchId&&!branch)throw new AppError('inactiveBranch')
  if(input.doctorId){const doctor=directory.doctors.find(item=>item.id===input.doctorId&&item.isActive),user=directory.users.find(item=>item.id===doctor?.userId);if(!doctor||!user?.isActive||branch&&!user.branches.includes(branch.name))throw new AppError('doctor')}
  const previous=id?service.prices.find(item=>item.id===id):null
  if(id&&(!previous||previous.cancelled||previous.removedOn||previous.from<=today()))throw new AppError('priceImmutable')
  if(previous&&scopeKey(previous)!==scopeKey(input))throw new AppError('priceScope')
  if(input.from>today()&&service.prices.some(item=>item.id!==id&&!item.cancelled&&!item.removedOn&&scopeKey(item)===scopeKey(input)&&item.from===input.from))throw new AppError('priceDuplicate',{from:'priceDuplicate'})
  const price={...input,discount:input.discountType==='none'?0:input.discount,id:previous?.id??crypto.randomUUID(),createdAt:new Date().toISOString()}
  if(previous)Object.assign(previous,price);else service.prices.push(price)
  audit(service,previous?'Updated':'Created',`${service.code}: ${special?'Special price':'Clinic price'} set to ${price.amount}${price.discount?' with '+price.discount+(price.discountType==='percent'?'% off':' off'):''} from ${price.from}${price.to?' to '+price.to:''}`)
  return service
})
export const cancelServicePrice=({serviceId,id,remove=false})=>updateClinicDirectory(PERMISSIONS.pricesManage,directory=>{
  const service=find(directory,serviceId),price=service.prices.find(item=>item.id===id)
  if(!price||price.cancelled||price.removedOn)throw new AppError('recordMissing')
  if(remove){if(!price.branchId&&!price.doctorId)throw new AppError('priceScope');for(const item of service.prices)if(scopeKey(item)===scopeKey(price)&&!item.removedOn)item.removedOn=today()}
  else{if(price.from<=today())throw new AppError('priceImmutable');price.cancelled=true}
  audit(service,'Updated',`${service.code}: ${remove?'Special price removed':'Planned price cancelled'}`);return service
})
