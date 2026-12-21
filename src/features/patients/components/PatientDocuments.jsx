import {useEffect,useState} from 'react'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import {PatientCard,PatientTable,PatientBadge} from './PatientShared'
import {dateText,fileTypes} from '../constants/patientData'

export default function PatientDocuments({patient,t,arabic,onUpload,onRequest,onOpen,onRevoke}){
  const [type,setType]=useState('all'),[source,setSource]=useState('all'),[now,setNow]=useState(Date.now)
  useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),60000);return()=>clearInterval(timer)},[])
  const documents=patient.documents.filter(file=>(type==='all'||file.type===type)&&(source==='all'||file.source===source))
  return <><PatientCard title={`${t('documents')} (${patient.documents.length})`} action={onUpload&&<ClinicButton variant="primary" onClick={onUpload}>{t('upload')}</ClinicButton>}><div className="patient-inline-filters"><ClinicSelect aria-label={t('type')} value={type} onChange={event=>setType(event.target.value)} options={[{value:'all',label:t('allTypes')},...fileTypes]}/><ClinicSelect aria-label={t('source')} value={source} onChange={event=>setSource(event.target.value)} options={[{value:'all',label:t('anySource')},'Staff upload','Patient upload']}/></div>
    <PatientTable columns={['file','type','linkedTo','source','uploaded','actions'].map(t)} rows={documents.map(file=>({id:file.id,cells:[<><strong>{file.name}</strong><small>{file.mime} · {Math.ceil(file.size/1024)} KB</small></>,file.type,<>{file.visitId?t('visit'):t('patientRecord')}{file.orderId&&<small>{t('order')}</small>}</>,file.source,<>{dateText(file.createdAt,arabic)}<small>{file.createdBy}</small></>,<ClinicButton onClick={()=>onOpen(file)}>{t('open')}</ClinicButton>]}))} empty={t('noFiles')}/></PatientCard>
    <PatientCard title={`${t('uploadRequests')} (${patient.uploadRequests.length})`} action={onRequest&&<ClinicButton onClick={onRequest}>{t('request')}</ClinicButton>}><PatientTable columns={['requested','type','expires','status','actions'].map(t)} rows={patient.uploadRequests.map(request=>{const status=request.status==='Pending'&&Date.parse(request.expiresAt)<now?'Expired':request.status;return {id:request.id,cells:[<>{dateText(request.createdAt,arabic)}<small>{request.createdBy}</small></>,request.type,dateText(request.expiresAt,arabic),<PatientBadge tone={status==='Pending'?'info':status==='Completed'?'good':'neutral'}>{status}</PatientBadge>,onRevoke&&status==='Pending'?<button className="patient-text-button" onClick={()=>onRevoke(request.id)}>{t('revoke')}</button>:'—']}})} empty={t('noRecords')}/></PatientCard>
  </>
}
