import {useNavigate} from 'react-router-dom'
import useBranch from '../features/auth/hooks/useBranch'
import {branchSelectionPath} from '../features/auth/utils/branchAccess'
import ClinicIcon from '../shared/components/ClinicIcon'
import ClinicSelect from '../shared/components/ClinicSelect'

export default function BranchSwitcher({arabic}) {
  const branch = useBranch(), navigate = useNavigate()
  const all = arabic ? 'كل الفروع' : 'All branches'
  const label = arabic ? 'فرع العمل' : 'Working branch'
  const name = branch.activeBranch ? (arabic ? branch.activeBranch.nameAr || branch.activeBranch.name : branch.activeBranch.name) : all
  const options = [
    ...(branch.clinicWide ? [{value:'all',label:all}] : []),
    ...branch.branches.map(item => ({value:item.id,label:arabic ? item.nameAr || item.name : item.name})),
  ]
  return <div className="clinic-branch" aria-busy={branch.isPending}><ClinicIcon name="pin"/>
    {branch.isPending ? <span role="status">{arabic ? 'جارٍ التحميل…' : 'Loading…'}</span> : branch.isError ? <button type="button" className="branch-switch-retry" onClick={() => branch.refetch()}>{arabic ? 'إعادة تحميل الفروع' : 'Retry branches'}</button> : !branch.clinicWide && branch.branches.length === 1 ? <strong title={label}>{name}</strong> : !options.length ? <button type="button" className="branch-switch-retry" onClick={() => navigate(branchSelectionPath)}>{arabic ? 'اختيار الفرع' : 'Choose branch'}</button> : <ClinicSelect aria-label={label} value={branch.activeBranchId ?? 'all'} options={options} onChange={event => branch.selectBranch(event.target.value === 'all' ? null : event.target.value)}/>}
  </div>
}
