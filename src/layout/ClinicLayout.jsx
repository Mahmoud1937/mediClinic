import { useState } from 'react'
import ClinicSidebar from '../sidebar/ClinicSidebar'
import ClinicTopBar from '../navbar/ClinicTopBar'
import '../shared/styles/clinic-tokens.css'
import './clinic.css'

export default function ClinicLayout({ children, arabic = false, onToggleLanguage, running = false, search = '', onSearchChange, onNavigate, onNotifications, onAccount, notificationCount = 3, activeItem = 'dashboard', pageTitle, searchLabel, clinicDisplayName, clinicLogo, iconAssets, brandMark, className = '' }) {
  const [collapsed, setCollapsed] = useState(false)
  const [theme, setTheme] = useState('light')
  const clinicName = clinicDisplayName ?? (arabic ? 'مجموعة النور الطبية' : 'Al Noor Medical Group')
  return <div className={`clinic-workspace${collapsed ? ' sidebar-collapsed' : ''} ${className}`} dir={arabic ? 'rtl' : 'ltr'} lang={arabic ? 'ar' : 'en'} data-theme={theme}>
    <a href="#clinic-main" className="clinic-skip-link">{arabic ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
    <ClinicSidebar iconAssets={iconAssets} brandMark={brandMark} clinicLogo={clinicLogo} activeItem={activeItem} collapsed={collapsed} onToggle={() => setCollapsed(value => !value)} arabic={arabic} running={running} clinicName={clinicName} onNavigate={onNavigate} onNotifications={onNotifications} onAccount={onAccount} notificationCount={notificationCount} />
    <div className="clinic-content"><ClinicTopBar pageTitle={pageTitle} searchLabel={searchLabel} clinicName={clinicName} arabic={arabic} onToggleLanguage={onToggleLanguage} theme={theme} onToggleTheme={() => setTheme(value => value === 'light' ? 'dark' : 'light')} search={search} onSearchChange={onSearchChange} onNotifications={onNotifications} onAccount={onAccount} notificationCount={notificationCount} />
      <main className="clinic-main" id="clinic-main" tabIndex={-1}>{children}</main>
    </div>
  </div>
}
