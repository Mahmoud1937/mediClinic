import { useState,useCallback } from 'react'
import {useNavigate} from 'react-router-dom'
import useNotifications from '../features/notifications/hooks/useNotifications'
import NotificationsPanel from '../features/notifications/components/NotificationsPanel'
import '../features/notifications/styles/notifications.css'
import ClinicSidebar from '../sidebar/ClinicSidebar'
import ClinicTopBar from '../navbar/ClinicTopBar'
import '../shared/styles/clinic-tokens.css'
import './clinic.css'

export default function ClinicLayout({ children, arabic = false, onToggleLanguage, running = false, search = '', onSearchChange, onNavigate, onAccount, activeItem = 'dashboard', pageTitle, searchLabel, clinicDisplayName, clinicLogo, iconAssets, brandMark, className = '' }) {
  const [collapsed, setCollapsed] = useState(false)
  const [theme, setTheme] = useState('light')
  const notifications=useNotifications(),navigate=useNavigate()
  const [notificationsOpen,setNotificationsOpen]=useState(false)
  const closeNotifications=useCallback(()=>setNotificationsOpen(false),[])
  const notificationCount=notifications.unread
  const clinicName = clinicDisplayName ?? (arabic ? 'مجموعة النور الطبية' : 'Al Noor Medical Group')
  return <div className={`clinic-workspace${collapsed ? ' sidebar-collapsed' : ''} ${className}`} dir={arabic ? 'rtl' : 'ltr'} lang={arabic ? 'ar' : 'en'} data-theme={theme}>
    <a href="#clinic-main" className="clinic-skip-link">{arabic ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
    <ClinicSidebar iconAssets={iconAssets} brandMark={brandMark} clinicLogo={clinicLogo} activeItem={activeItem} collapsed={collapsed} onToggle={() => setCollapsed(value => !value)} arabic={arabic} running={running} clinicName={clinicName} onNavigate={onNavigate} onNotifications={()=>{closeNotifications();navigate('/clinic/notifications')}} onAccount={onAccount} notificationCount={notificationCount} />
    <div className="clinic-content"><ClinicTopBar pageTitle={pageTitle} searchLabel={searchLabel} clinicName={clinicName} arabic={arabic} onToggleLanguage={onToggleLanguage} theme={theme} onToggleTheme={() => setTheme(value => value === 'light' ? 'dark' : 'light')} search={search} onSearchChange={onSearchChange} onNotifications={()=>setNotificationsOpen(value=>!value)} onAccount={onAccount} notificationCount={notificationCount} />
      {notificationsOpen&&<NotificationsPanel notifications={notifications} ar={arabic} onClose={closeNotifications}/>}
      <main className="clinic-main" id="clinic-main" tabIndex={-1}>{children}</main>
    </div>
  </div>
}
