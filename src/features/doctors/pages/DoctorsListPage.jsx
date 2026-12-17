import {useState} from 'react'
import {useLocation,useNavigate,useSearchParams,Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicSelect from '../../../shared/components/ClinicSelect'
import QueryErrorState from '../../../shared/components/QueryErrorState'
import PermissionGuard from '../../auth/components/PermissionGuard'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {doctorUser,doctorSpecialty,eligibleDoctorUsers} from '../../../shared/constants/clinicDirectoryData'
import {doctorText} from '../constants/doctorsCopy'
import useDoctorsQuery from '../hooks/useDoctorsQuery'
import DoctorsTable from '../components/DoctorsTable'
import DoctorProfileForm from '../components/DoctorProfileForm'

export default function DoctorsListPage(){
  const {i18n}=useTranslation(),arabic=i18n.language.startsWith('ar'),t=doctorText(arabic)
  const query=useDoctorsQuery(),navigate=useNavigate(),location=useLocation(),[params,setParams]=useSearchParams()
  const [search,setSearch]=useState(''),[status,setStatus]=useState('active'),[branch,setBranch]=useState('all'),[sort,setSort]=useState({key:'doctor',descending:false})
  const [notice,setNotice]=useState(null)
  const state=params.get('state'),specialty=params.get('specialty')??'all'
  const creating=location.pathname.endsWith('/new')
  const data=query.data
  const prerequisite=state==='no-users'?'users':state==='no-specialties'?'specialties':data&&!eligibleDoctorUsers(data).length?'users':data&&!data.specialties.some(item=>item.isEnabled)?'specialties':null
  function close(){navigate('/clinic/doctors')}
  function clear(){setSearch('');setStatus('active');setBranch('all');setParams({})}
  let rows=data?.doctors.filter(doctor=>{
    const user=doctorUser(data,doctor)
    return `${user.name} ${user.nameAr} ${doctor.licenseNumber}`.toLowerCase().includes(search.toLowerCase())&&(specialty==='all'||doctor.specialtyId===specialty)&&(status==='all'||doctor.isActive===(status==='active'))&&(branch==='all'||user.branches.includes(branch))
  })??[]
  if(['empty','no-matches'].includes(state))rows=[]
  const sortValue=doctor=>{const user=doctorUser(data,doctor);return sort.key==='doctor'?(arabic?user.nameAr:user.name):sort.key==='specialty'?doctorSpecialty(data,doctor).name:sort.key==='rank'?doctor.clinicalRank:sort.key==='branches'?user.branches.join(','):String(doctor.isActive)}
  rows.sort((a,b)=>sortValue(a).localeCompare(sortValue(b))*(sort.descending?-1:1))
  function changeSpecialty(value){setParams(current=>{const next=new URLSearchParams(current);value==='all'?next.delete('specialty'):next.set('specialty',value);return next})}
  return <DirectoryShell title={t('doctors')} search={search} onSearchChange={setSearch}>
    <header className="directory-page-header"><div><h1>{t('doctors')}</h1><p>{t('subtitle')}</p></div><div className="directory-actions">
      <Link className="clinic-button clinic-button-medium" to="/clinic/specialties"><DirectoryIcon name="specialties"/>{t('specialties')}</Link>
      <PermissionGuard permission={PERMISSIONS.doctorsCreate}><ClinicButton variant="primary" size="medium" onClick={()=>navigate('/clinic/doctors/new')}><DirectoryIcon name="plus"/>{t('create')}</ClinicButton></PermissionGuard>
    </div></header>
    {query.isPending?<p role="status">{t('loading')}</p>:query.isError?<QueryErrorState error={query.error} onRetry={()=>query.refetch()}/>:<>
      {!!data.doctors.length&&state!=='empty'&&<div className="directory-filters">
        <label className="directory-search"><DirectoryIcon name="search"/><input aria-label={t('search')} placeholder={t('search')} value={search} onChange={event=>setSearch(event.target.value)}/></label>
        <div className="directory-filter"><ClinicSelect aria-label={t('specialty')} value={specialty} onChange={event=>changeSpecialty(event.target.value)} options={[{value:'all',label:t('allSpecialties')},...data.specialties.map(item=>({value:item.id,label:arabic?item.nameAr:item.name}))]} indicator={<DirectoryIcon name="down"/>}/></div>
        <div className="directory-filter directory-status-filter"><ClinicSelect aria-label={t('status')} value={status} onChange={event=>setStatus(event.target.value)} options={['active','inactive','all'].map(value=>({value,label:t(value)}))} indicator={<DirectoryIcon name="down"/>}/></div>
        <div className="directory-filter"><ClinicSelect aria-label={t('branches')} value={branch} onChange={event=>setBranch(event.target.value)} options={[{value:'all',label:t('allBranches')},...new Set(data.users.flatMap(user=>user.branches))]} indicator={<DirectoryIcon name="down"/>}/></div>
      </div>}
      {specialty!=='all'&&<div className="directory-filter-chip">{arabic?data.specialties.find(item=>item.id===specialty)?.nameAr:data.specialties.find(item=>item.id===specialty)?.name}<button aria-label={t('clear')} onClick={()=>changeSpecialty('all')}>×</button></div>}
      {rows.length?<DoctorsTable directory={data} rows={rows} arabic={arabic} t={t} onSort={key=>setSort(current=>({key,descending:current.key===key?!current.descending:false}))}/>:
        <section className="directory-empty"><span className="directory-empty-icon"><DirectoryIcon name="empty"/></span><h2>{t(!data.doctors.length||state==='empty'?'empty':'noMatches')}</h2>
          <p>{t(!data.doctors.length||state==='empty'?'emptyHint':'noMatchesHint')}</p>
          <ClinicButton onClick={!data.doctors.length||state==='empty'?()=>navigate('/clinic/doctors/new'):clear}>{t(!data.doctors.length||state==='empty'?'create':'clear')}</ClinicButton></section>}
      {creating&&(prerequisite?<DirectoryDialog title={t(prerequisite==='users'?'noUsers':'noSpecialties')} width={480} onClose={close}
        actionLabel={t(prerequisite==='users'?'users':'goSpecialties')} cancelLabel={t('done')} closeLabel={t('close')}
        onSubmit={event=>{event.preventDefault();if(prerequisite==='specialties')navigate('/clinic/specialties');else{close();setNotice(t('noUsersHint'))}}}>
        <p>{t(prerequisite==='users'?'noUsersHint':'noSpecialtiesHint')}</p>
      </DirectoryDialog>:<DoctorProfileForm directory={data} t={t} onClose={close} onSaved={doctor=>navigate('/clinic/doctors/'+doctor.id,{state:{notice:'created'}})} previewErrors={state==='errors'}/>)}
    </>}
    {notice&&<DirectoryDialog title={t('userAccount')} onClose={()=>setNotice(null)} cancelLabel={t('close')}><p>{notice}</p></DirectoryDialog>}
  </DirectoryShell>
}
