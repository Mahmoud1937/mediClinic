import { createBrowserRouter, Navigate } from 'react-router-dom'
import AuthScreen from '../features/auth/AuthScreen'
import { authPaths, resetPages } from '../features/auth/constants/authRoutes'
import LoginPage from '../features/auth/pages/LoginPage'
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage'
import ProtectedRoute from '../shared/components/ProtectedRoute'
import { PERMISSIONS } from '../features/auth/constants/permissionCodes'
import ClinicOverviewPage from '../features/clinic-overview/pages/ClinicOverviewPage'

const router = createBrowserRouter([
  { index: true, element: <Navigate to={authPaths.login} replace /> },
  { Component: ProtectedRoute, children: [
  { path: '/clinic/overview', Component: ClinicOverviewPage, handle: { permissions: [PERMISSIONS.overview], setupVariant: 'new' } },
  { path: '/clinic/overview/setup', Component: ClinicOverviewPage, handle: { permissions: [PERMISSIONS.overview], setupVariant: 'progress' } },
  { path: '/clinic/overview/running', Component: ClinicOverviewPage, handle: { permissions: [PERMISSIONS.overview], setupVariant: 'running' } },
  { path:'/clinic/visits',handle:{permissions:[PERMISSIONS.visitsRead]},lazy:async()=>({Component:(await import('../features/visits/VisitsScreen')).default}),children:[
    {index:true,lazy:async()=>({Component:(await import('../features/visits/pages/VisitsListPage')).default})},
    {path:'all',lazy:async()=>({Component:(await import('../features/visits/pages/VisitsListPage')).default})},
    {path:'walk-in',element:<Navigate to="/clinic/appointments/new" replace/>},
    {path:':visitId',lazy:async()=>({Component:(await import('../features/visits/pages/VisitDetailsPage')).default})},
  ]},
  { path:'/clinic/doctors', handle:{permissions:[PERMISSIONS.doctorsRead]}, lazy:async()=>({Component:(await import('../features/doctors/pages/DoctorsListPage')).default}) },
  { path:'/clinic/doctors/new', handle:{permissions:[PERMISSIONS.doctorsRead,PERMISSIONS.doctorsCreate]}, lazy:async()=>({Component:(await import('../features/doctors/pages/DoctorsListPage')).default}) },
  { path:'/clinic/doctors/:doctorId/:tab?', handle:{permissions:[PERMISSIONS.doctorsRead]}, lazy:async()=>({Component:(await import('../features/doctors/pages/DoctorProfilePage')).default}) },
  { path:'/clinic/specialties', handle:{permissions:[PERMISSIONS.specialtiesRead]}, lazy:async()=>({Component:(await import('../features/specialties/pages/SpecialtiesPage')).default}) },
  { path: '/clinic/profile', handle: { permissions: [PERMISSIONS.profileRead] }, lazy: async () => ({ Component: (await import('../features/clinic-profile/pages/ClinicProfilePage')).default }) },
  { path: '/clinic/appointments', handle: { permissions: [PERMISSIONS.appointmentsRead] }, lazy: async () => ({ Component: (await import('../features/appointments/AppointmentsScreen')).default }), children: [
    { index: true, lazy: async () => ({ Component: (await import('../features/appointments/pages/AppointmentsListPage')).default }) },
    { path: 'calendar', lazy: async () => ({ Component: (await import('../features/appointments/pages/AppointmentsCalendarPage')).default }) },
    { path: 'new', handle: { permissions: [PERMISSIONS.appointmentsCreate] }, lazy: async () => { const {default: Page} = await import('../features/appointments/pages/AppointmentsListPage'); return { Component: () => <Page booking /> } } },
    { path: 'register', handle: { permissions: [PERMISSIONS.appointmentsCreate, PERMISSIONS.patientsCreate] }, lazy: async () => { const {default: Page} = await import('../features/appointments/pages/AppointmentsListPage'); return { Component: () => <Page booking register /> } } },
    { path: ':appointmentId', lazy: async () => ({ Component: (await import('../features/appointments/pages/AppointmentDetailsPage')).default }) },
  ] },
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
