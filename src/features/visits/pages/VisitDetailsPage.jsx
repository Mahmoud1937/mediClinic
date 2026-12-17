import {useState} from 'react'
import {Link,useParams,useOutletContext,useSearchParams} from 'react-router-dom'
import ClinicButton from '../../../shared/components/ClinicButton'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import VisitIcon from '../components/VisitIcon'
import VisitHero from '../components/VisitHero'
import {clinicalTabs} from '../constants/visits'
import VisitSummary,{VisitSection,VisitHistory} from '../components/VisitSummary'
import VisitClinicalRecord from '../components/VisitClinicalRecord'
import VisitActionDialog from '../components/VisitActionDialog'
import VisitInvoiceDialog from '../components/VisitInvoiceDialog'
import useVisitMutation from '../hooks/useVisitMutation'
import {transitionVisit} from '../services/visitsService'

export default function VisitDetailsPage(){
  const {visitId}=useParams(),{records,arabic,t}=useOutletContext(),[params,setParams]=useSearchParams()
  const [dialog,setDialog]=useState(null)
  const tab=clinicalTabs.includes(params.get('tab'))?params.get('tab'):'summary'
  const mutation=useVisitMutation(transitionVisit,{notify:true})
  const visit=records.visits.find(item=>item.id===visitId),patient=visit?records.patients.find(item=>item.id===visit.patientId):null
  if(!visit||!patient)return <section className="visit-empty"><VisitIcon name="empty"/><h1>{t('notAvailable')}</h1><p>{t('notAvailableHint')}</p><Link className="clinic-button" to="/clinic/visits">{t('back')}</Link></section>
  function setTab(value){setParams(current=>{const next=new URLSearchParams(current);value==='summary'?next.delete('tab'):next.set('tab',value);return next})}
  return <>
    <VisitHero visit={visit} patient={patient} t={t} arabic={arabic} tab={tab} onTab={setTab} busy={mutation.isPending}
      onStart={()=>{if(!mutation.isPending)mutation.mutate({id:visit.id,action:'start'})}} onCancel={()=>setDialog({kind:'cancel'})} onComplete={()=>setDialog({kind:'complete'})}/>
    {visit.status==='Waiting'&&<div className="visit-alert visit-tone-info"><VisitIcon name="info"/><div><strong>{t('startNotice')}</strong><p>{t('startNoticeBody')}</p></div></div>}
    {tab==='summary'?<>
      <div className="visit-details-columns"><div className="visit-details-primary"><VisitSummary visit={visit} t={t} arabic={arabic}/><VisitClinicalRecord visit={visit} t={t}/>
        {visit.status==='Waiting'&&<VisitHistory visit={visit} t={t} arabic={arabic}/>}
      </div><aside className="visit-details-secondary">
        <VisitSection title={t('activeConditions')} icon="heart"><div className="visit-condition-list">{visit.conditions.length?visit.conditions.map(item=><span className="visit-small-tag visit-tone-neutral" key={item}>{item}</span>):<p className="visit-muted">{t('noConditions')}</p>}</div></VisitSection>
        <VisitSection title={t('billing')} subtitle={t('billingHint')} icon="receipt"><div className="visit-invoice-summary"><div><strong>{visit.invoice?.id??t('noInvoice')}</strong><p>{visit.invoice?t(visit.invoice.status)+' · EGP '+visit.invoice.total+(visit.invoice.paid?' · '+t('Paid'):''):t('invoiceHint')}</p></div><span className={'visit-small-tag '+(visit.invoice?.paid?'visit-tone-good':visit.invoice?'visit-tone-info':'visit-tone-neutral')}>{t(visit.invoice?.paid?'Paid':visit.invoice?.status??'notStarted')}</span></div>
          {visit.invoice?<ClinicButton onClick={()=>setDialog({kind:'invoice'})}>{t('openInvoice')}</ClinicButton>:<PermissionGuard permission={PERMISSIONS.invoicesCreate}><ClinicButton onClick={()=>setDialog({kind:'invoice'})}>{t('createInvoice')}</ClinicButton></PermissionGuard>}
        </VisitSection>
        <VisitSection title={t('previous')} icon="clock"><ClinicButton variant="ghost" onClick={()=>setDialog({kind:'previous'})}>{t('fullHistory')}</ClinicButton>
          {visit.previous.length?<div className="visit-previous-list">{visit.previous.map(item=><article key={item.id}><div><strong>{t(item.visitType)}</strong><small>{item.date} · {item.doctor}</small></div><ClinicButton variant="ghost" onClick={()=>setDialog({kind:'previous',item})}>{t('open')}</ClinicButton></article>)}</div>:<p className="visit-muted">{t('noPrevious')}</p>}
        </VisitSection>
      </aside></div>
      {visit.status!=='Waiting'&&<VisitHistory visit={visit} t={t} arabic={arabic}/>}
    </>:<VisitClinicalRecord visit={visit} t={t} tab={tab}/>}
    {['cancel','complete'].includes(dialog?.kind)&&<VisitActionDialog visit={visit} action={dialog.kind} t={t} onClose={()=>setDialog(null)} onSaved={()=>setDialog(null)}/>}
    {dialog?.kind==='invoice'&&<VisitInvoiceDialog visit={visit} t={t} arabic={arabic} onClose={()=>setDialog(null)} onSaved={()=>setDialog(null)}/>}
    {dialog?.kind==='previous'&&<DirectoryDialog title={t('previous')} onClose={()=>setDialog(null)} closeLabel={t('close')} cancelLabel={t('close')}>
      {(dialog.item?[dialog.item]:visit.previous).map(item=><div key={item.id}><strong>{t(item.visitType)}</strong><p>{item.date} · {item.doctor}</p></div>)}
      {!visit.previous.length&&<p>{t('noPrevious')}</p>}
    </DirectoryDialog>}
  </>
}
