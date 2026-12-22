import ClinicAvatar from '../shared/components/ClinicAvatar'
import ClinicIcon from '../shared/components/ClinicIcon'
import { clinicAssets } from '../shared/constants/clinicAssets'
import { clinicNavigation } from './clinicNavigation'

export default function ClinicSidebar({ collapsed = false, onToggle, arabic = false, running = false, activeItem = 'dashboard', onNavigate, onNotifications, onAccount, clinicName, notificationCount = 3, clinicLogo, iconAssets = {}, brandMark }) {
  const label = item => arabic ? item.labelAr : item.label
  function renderItem(item) {
    if (item.runningOnly && !running) return null
    return <button className={`clinic-nav-item${activeItem === item.id ? ' is-active' : ''}`} type="button" key={item.id} aria-current={activeItem === item.id ? 'page' : undefined} title={collapsed ? label(item) : undefined} onClick={() => onNavigate?.(item.id)}>
      <ClinicIcon src={iconAssets[item.id]} name={item.icon} /><span className="clinic-sidebar-label">{label(item)}</span>
    </button>
  }
  return <aside className={`clinic-sidebar${collapsed ? ' is-collapsed' : ''}`} aria-label={arabic ? 'القائمة الرئيسية' : 'Main navigation'}>
    <a className="clinic-sidebar-brand" href="/clinic/overview" aria-label="Clinic"><img src={brandMark ?? clinicAssets.mark} alt="" /><span className="clinic-sidebar-label">CLINIC</span></a>
    <div className="clinic-switcher">{clinicLogo ? <img className="cp-sidebar-logo" src={clinicLogo} alt="" /> : <ClinicAvatar initials="AN" />}<div className="clinic-sidebar-label"><strong>{clinicName}</strong><p>{arabic ? 'مدير العيادة' : 'Clinic Admin'}</p></div></div>
    <nav className="clinic-nav">{clinicNavigation.filter(group => !group.runningOnly || running).map(group => group.items ? <div key={group.id} className="clinic-nav-group"><h2 className="clinic-sidebar-label">{label(group)}</h2>{group.items.map(renderItem)}</div> : renderItem(group))}</nav>
    <div className="clinic-sidebar-footer">
      <button type="button" className={`clinic-nav-item${activeItem==='notifications'?' is-active':''}`} aria-current={activeItem==='notifications'?'page':undefined} onClick={onNotifications} title={arabic ? 'الإشعارات' : 'Notifications'}><ClinicIcon name="bell" /><span className="clinic-sidebar-label">{arabic ? 'الإشعارات' : 'Notifications'}</span>{notificationCount > 0 && <span className="clinic-unread">{notificationCount}</span>}</button>
      <button type="button" className="clinic-nav-item" onClick={onAccount} title={arabic ? 'حسابي' : 'My account'}><ClinicIcon name="user" /><span className="clinic-sidebar-label">{arabic ? 'حسابي' : 'My account'}</span></button>
      <button type="button" className="clinic-nav-item" onClick={onToggle} aria-expanded={!collapsed} title={arabic ? 'تبديل القائمة الجانبية' : 'Toggle sidebar'}><ClinicIcon name="sidebar" /><span className="clinic-sidebar-label">{arabic ? 'طي القائمة الجانبية' : 'Collapse sidebar'}</span></button>
    </div>
  </aside>
}
