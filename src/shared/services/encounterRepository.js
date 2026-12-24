import AppError from '../utils/AppError'
import {requirePermission} from '../../features/auth/utils/authSession'
import {initialAppointments,patients} from '../../features/appointments/constants/appointments'
import {appointmentsStorageKey} from '../../features/appointments/constants/appointmentQueries'
import {initialVisitRecords} from '../../features/visits/constants/visits'

export function authorizeEncounter(permission){const denied=requirePermission(permission);if(denied)throw new AppError(denied)}
export function readEncounterRecords(){
  let raw
  try{raw=localStorage.getItem(appointmentsStorageKey)}catch{throw new AppError('storage')}
  let records
  try{
    records=raw?JSON.parse(raw):structuredClone({appointments:initialAppointments,patients})
    if(!Array.isArray(records.appointments)||!Array.isArray(records.patients))throw new Error()
    if(records.staffMessages!==undefined&&(!Array.isArray(records.staffMessages)||!records.staffMessages.every(item=>item.id&&item.staffId&&item.clinicId&&typeof item.text==='string'&&typeof item.recipient==='string')))throw new Error()
    if(!records.patients.every(item=>item.id&&typeof item.name==='string'&&typeof item.mrn==='string'))throw new Error()
    if(!records.appointments.every(item=>item.id&&item.date&&item.time&&Array.isArray(item.history)&&Array.isArray(item.messages)&&records.patients.some(patient=>patient.id===item.patientId)))throw new Error()
    if(records.visits===undefined)records.visits=initialVisitRecords(records,!!raw)
    if(!Array.isArray(records.visits)||!records.visits.every(item=>item.id&&item.checkedInAt&&Array.isArray(item.history)&&item.clinical&&records.patients.some(patient=>patient.id===item.patientId)))throw new Error()
    return records
  }catch{throw new AppError('corruptData')}
}
let queue=Promise.resolve()
export function mutateEncounterRecords(permission,update){
  const execute=()=>{
    authorizeEncounter(permission)
    const records=readEncounterRecords(),result=update(records)
    try{localStorage.setItem(appointmentsStorageKey,JSON.stringify(records))}catch{throw new AppError('storage')}
    return {records,result}
  }
  const run=()=>navigator.locks?navigator.locks.request(appointmentsStorageKey,execute):execute()
  const result=queue.then(run);queue=result.catch(()=>{});return result
}
