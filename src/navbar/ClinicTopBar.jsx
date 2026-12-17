import { useEffect, useRef } from 'react'
import ClinicAvatar from '../shared/components/ClinicAvatar'
import ClinicIcon from '../shared/components/ClinicIcon'
import ClinicSelect from '../shared/components/ClinicSelect'

export default function ClinicTopBar({ clinicName, arabic, onToggleLanguage, theme, onToggleTheme, search, onSearchChange, onNotifications, onAccount, notificationCount = 3, pageTitle, searchLabel }) {
  const searchRef = useRef(null)
  useEffect(() => {
    const focusSearch = event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); searchRef.current?.focus() } }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])
  return <header className="clinic-topbar">
    <nav className="clinic-breadcrumb" aria-label={arabic ? 'مسار التنقل' : 'Breadcrumb'}><span>{clinicName}</span><ClinicIcon name="chevron" /><strong>{pageTitle ?? (arabic ? 'لوحة التحكم' : 'Dashboard')}</strong></nav>
    <div className="clinic-topbar-controls">
      <label className="clinic-search"><ClinicIcon name="search" /><input ref={searchRef} type="search" value={search} onChange={event => onSearchChange(event.target.value)} aria-label={searchLabel ?? (arabic ? 'ابحث في خطوات الإعداد' : 'Search setup steps')} placeholder={arabic ? 'بحث' : 'Search'} /><kbd>Ctrl K</kbd></label>
      <div className="clinic-branch"><ClinicIcon name="pin" /><ClinicSelect aria-label={arabic ? 'الفرع' : 'Branch'} options={[arabic?'كل الفروع':'All branches']} /></div>
      <button className="clinic-icon-button" type="button" onClick={onToggleTheme} aria-label={arabic ? 'تغيير المظهر' : 'Toggle theme'} aria-pressed={theme === 'dark'}><ClinicIcon name="moon" /></button>
      <button className="clinic-icon-button clinic-language-toggle" type="button" onClick={onToggleLanguage} aria-label={arabic ? 'Switch to English' : 'التبديل إلى العربية'}>{arabic ? 'EN' : 'ع'}</button>
      <button className="clinic-icon-button clinic-notifications" type="button" onClick={onNotifications} aria-label={arabic ? `الإشعارات، ${notificationCount} غير مقروءة` : `Notifications, ${notificationCount} unread`}><ClinicIcon name="topBell" />{notificationCount > 0 && <span className="clinic-unread">{notificationCount}</span>}</button>
      <button className="clinic-icon-button" type="button" onClick={onAccount} aria-label={arabic ? 'حسابي' : 'My account'}><ClinicAvatar initials="RA" size="small" /></button>
    </div>
  </header>
}
