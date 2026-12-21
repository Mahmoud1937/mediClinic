import {useTranslation} from 'react-i18next'
import DirectoryShell from '../../../shared/components/DirectoryShell'
import '../styles/staff.css'

export default function StaffShell({children,title,roles=false,search,onSearchChange}){
  const {i18n}=useTranslation()
  return <DirectoryShell title={title} activeItem={roles?'roles':'accounts'} className="staff-workspace" search={search} onSearchChange={onSearchChange}>
    <div className="staff-content" lang={i18n.language}>{children}</div>
  </DirectoryShell>
}
