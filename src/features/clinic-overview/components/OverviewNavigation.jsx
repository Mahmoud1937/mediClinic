import { NavLink } from 'react-router-dom'

const overviewPages = [
  { path: '/clinic/overview', label: 'New clinic', labelAr: 'عيادة جديدة' },
  { path: '/clinic/overview/setup', label: 'Setup in progress', labelAr: 'الإعداد جارٍ' },
  { path: '/clinic/overview/running', label: 'Running clinic', labelAr: 'عيادة شغّالة' },
]

export default function OverviewNavigation({ arabic = false }) {
  return <nav className="clinic-overview-navigation" aria-label={arabic ? 'صفحات نظرة عامة على العيادة' : 'Clinic overview pages'}>
    {overviewPages.map(page => <NavLink key={page.path} to={page.path} end className={({ isActive }) => `clinic-overview-link${isActive ? ' is-active' : ''}`}>
      {arabic ? page.labelAr : page.label}
    </NavLink>)}
  </nav>
}
