import {useState} from 'react'
import {Link,useNavigate,useParams} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import useAppointmentsQuery from '../../appointments/hooks/useAppointmentsQuery'
import {branchText} from '../constants/branchesCopy'
import {dayNames,rangeLabel} from '../constants/branchesData'
import useBranchesQuery from '../hooks/useBranchesQuery'
import BranchHero from '../components/BranchHero'
import OverviewTab from '../components/OverviewTab'
import HoursTab from '../components/HoursTab'
import ExceptionsTab from '../components/ExceptionsTab'
import StaffTab from '../components/StaffTab'
import BranchFormDialog from '../components/BranchFormDialog'
import ManagerDialog from '../components/ManagerDialog'
import StatusDialog from '../components/StatusDialog'
import HoursDialog from '../components/HoursDialog'
import ExceptionDialog from '../components/ExceptionDialog'
import ConflictsDialog from '../components/ConflictsDialog'
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog'
import {deleteException,deleteHours} from '../services/branchesService'
import '../styles/branches.css'

const tabs=['overview','hours','exceptions','staff']
export default function BranchDetailsPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=branchText(arabic),i=arabic?1:0
  const {branchId,tab:tabParam}=useParams(),navigate=useNavigate(),tab=tabs.includes(tabParam)?tabParam:'overview'
  const query=useBranchesQuery(),appointments=useAppointmentsQuery()
  const [dialog,setDialog]=useState(null),[notice,setNotice]=useState('')
  const directory=query.data,branch=directory?.branches.find(item=>item.id===branchId),records=appointments.data
  const saved=key=>{setDialog(null);setNotice(key)}
  const go=id=>navigate('/clinic/branches/'+branchId+(id==='overview'?'':'/'+id))
  const common={t,arabic,onClose:()=>setDialog(null)}
  return <DirectoryShell title={branch?.name??t('title')} activeItem="branches">
    {query.isPending?<div className="branch-skeleton" role="status" aria-label={t('loading')}>{[0,1,2].map(key=><span key={key}/>)}</div>
      :query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>
      :!branch?<section className="directory-empty branch-empty"><DirectoryIcon name="empty"/><h1>{t('unavailable')}</h1><p>{t('unavailableBody')}</p><Link className="clinic-button clinic-button-secondary clinic-button-medium" to="/clinic/branches">{t('back')}</Link></section>:<>
      <Link className="directory-text-link branch-back" to="/clinic/branches">‹ {t('back')}</Link>
      {notice&&<div className="directory-save-notice" role="status">{t(notice)}</div>}
      <BranchHero directory={directory} branch={branch} tab={tab} arabic={arabic} t={t} onEdit={()=>setDialog({kind:'edit'})} onStatus={()=>setDialog({kind:'status'})}/>
      {!branch.isActive&&<div className="directory-alert directory-inactive-alert"><DirectoryIcon name="warning"/><p>{t('inactiveHint')}</p></div>}
      {tab==='overview'&&<OverviewTab directory={directory} branch={branch} records={records} arabic={arabic} t={t} go={go} onEdit={()=>setDialog({kind:'edit'})} onManager={()=>setDialog({kind:'manager'})}/>}
      {tab==='hours'&&<HoursTab branch={branch} arabic={arabic} t={t} onAdd={day=>setDialog({kind:'hours',initialDay:day})} onEdit={(day,range)=>setDialog({kind:'hours',day,range})} onDelete={(day,range)=>setDialog({kind:'deleteHours',day,range})}/>}
      {tab==='exceptions'&&<ExceptionsTab branch={branch} records={records} arabic={arabic} t={t} onAdd={()=>setDialog({kind:'exception'})} onReview={(exception,conflicts)=>setDialog({kind:'conflicts',exception,conflicts})} onDelete={exception=>setDialog({kind:'deleteException',exception})}/>}
      {tab==='staff'&&<StaffTab directory={directory} branch={branch} arabic={arabic} t={t}/>}
      {dialog?.kind==='edit'&&<BranchFormDialog {...common} branch={branch} onSaved={()=>saved('savedUpdated')}/>}
      {dialog?.kind==='manager'&&<ManagerDialog {...common} directory={directory} branch={branch} onSaved={()=>saved('savedManager')}/>}
      {dialog?.kind==='status'&&<StatusDialog {...common} directory={directory} branch={branch} records={records} onSaved={()=>saved(branch.isActive?'savedDeactivated':'savedReactivated')}/>}
      {dialog?.kind==='hours'&&<HoursDialog {...common} branch={branch} day={dialog.day} range={dialog.range} initialDay={dialog.initialDay} onSaved={()=>saved('savedHours')}/>}
      {dialog?.kind==='deleteHours'&&<ConfirmDeleteDialog t={t} title={t('deleteRangeTitle')} body={t('deleteRangeBody',{range:rangeLabel(dialog.range),day:dayNames[dialog.day][i]})} mutationFn={deleteHours} payload={{branchId:branch.id,day:dialog.day,rangeId:dialog.range.id}} onClose={common.onClose} onSaved={()=>saved('savedHoursDeleted')}/>}
      {dialog?.kind==='exception'&&<ExceptionDialog {...common} branch={branch} onSaved={()=>saved('savedException')}/>}
      {dialog?.kind==='conflicts'&&<ConflictsDialog {...common} branch={branch} exception={dialog.exception} conflicts={dialog.conflicts} patients={records?.patients??[]} onSaved={()=>saved('savedResched')}/>}
      {dialog?.kind==='deleteException'&&<ConfirmDeleteDialog t={t} title={t('deleteExceptionTitle')} body={t('deleteExceptionBody',{reason:dialog.exception.reason})} mutationFn={deleteException} payload={{branchId:branch.id,exceptionId:dialog.exception.id}} onClose={common.onClose} onSaved={()=>saved('savedExceptionDeleted')}/>}
    </>}
  </DirectoryShell>
}
