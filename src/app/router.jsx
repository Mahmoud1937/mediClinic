import { createBrowserRouter, Navigate } from 'react-router-dom'
import AuthScreen from '../features/auth/AuthScreen'
import { authPaths, resetPages } from '../features/auth/constants/authRoutes'
import LoginPage from '../features/auth/pages/LoginPage'
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage'
import ClinicOverviewPage from '../features/clinic-overview/pages/ClinicOverviewPage'

const router = createBrowserRouter([
  { index: true, element: <Navigate to={authPaths.login} replace /> },
  { path: '/clinic/overview', Component: ClinicOverviewPage, handle: { setupVariant: 'new' } },
  { path: '/clinic/overview/setup', Component: ClinicOverviewPage, handle: { setupVariant: 'progress' } },
  { path: '/clinic/overview/running', Component: ClinicOverviewPage, handle: { setupVariant: 'running' } },
  { path: '/clinic/appointments', lazy: async () => ({ Component: (await import('../features/appointments/AppointmentsScreen')).default }), children: [
    { index: true, lazy: async () => ({ Component: (await import('../features/appointments/pages/AppointmentsListPage')).default }) },
    { path: 'calendar', lazy: async () => ({ Component: (await import('../features/appointments/pages/AppointmentsCalendarPage')).default }) },
    { path: 'new', lazy: async () => { const {default: Page} = await import('../features/appointments/pages/AppointmentsListPage'); return { Component: () => <Page booking /> } } },
    { path: 'register', lazy: async () => { const {default: Page} = await import('../features/appointments/pages/AppointmentsListPage'); return { Component: () => <Page booking register /> } } },
    { path: ':appointmentId', lazy: async () => ({ Component: (await import('../features/appointments/pages/AppointmentDetailsPage')).default }) },
  ] },
  {
    Component: AuthScreen,
    children: Object.entries(authPaths).map(([authPage, routePath]) => ({
      path: routePath,
      Component: resetPages.has(authPage) ? ResetPasswordPage : LoginPage,
      handle: { authPage },
    })),
  },
  { path: '*', element: <Navigate to={authPaths.login} replace /> },
])

export default router
