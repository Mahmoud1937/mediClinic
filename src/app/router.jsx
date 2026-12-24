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
  {path:'/auth/select-branch',lazy:async()=>({Component:(await import('../features/auth/pages/SelectBranchPage')).default})},
  { Component: ProtectedRoute, children: [
  {path:'/clinic/services',handle:{permissions:[PERMISSIONS.servicesRead]},lazy:async()=>({Component:(await import('../features/services/pages/ServicesPage')).default})},
  {path:'/clinic/services/:serviceId/:tab?',handle:{permissions:[PERMISSIONS.servicesRead]},lazy:async()=>({Component:(await import('../features/services/pages/ServiceDetailsPage')).default})},
  {path:'/clinic/notifications',handle:{permissions:[PERMISSIONS.notificationsRead]},lazy:async()=>({Component:(await import('../features/notifications/pages/NotificationsPage')).default})},
  {path:'/clinic/messages',handle:{permissions:[PERMISSIONS.messagesSend]},lazy:async()=>({Component:(await import('../features/messages/pages/PatientMessagesPage')).default})},
  {path:'/clinic/messages/settings',handle:{permissions:[PERMISSIONS.messagesSend]},lazy:async()=>({Component:(await import('../features/messages/pages/MessageSettingsPage')).default})},
  {path:'/clinic/patients',handle:{permissions:[PERMISSIONS.patientsRead]},lazy:async()=>({Component:(await import('../features/patients/pages/PatientsListPage')).default})},
  {path:'/clinic/patients/new',handle:{permissions:[PERMISSIONS.patientsRead,PERMISSIONS.patientsCreate]},lazy:async()=>({Component:(await import('../features/patients/pages/PatientsListPage')).default})},
  {path:'/clinic/patients/:patientId/:tab?',handle:{permissions:[PERMISSIONS.patientsRead]},lazy:async()=>({Component:(await import('../features/patients/pages/PatientDetailsPage')).default})},
  {path:'/clinic/users',handle:{permissions:[PERMISSIONS.usersRead]},lazy:async()=>({Component:(await import('../features/staff/pages/UsersListPage')).default})},
  {path:'/clinic/users/new',handle:{permissions:[PERMISSIONS.usersRead,PERMISSIONS.usersCreate]},lazy:async()=>({Component:(await import('../features/staff/pages/UsersListPage')).default})},
  {path:'/clinic/users/:userId/:tab?',handle:{permissions:[PERMISSIONS.usersRead]},lazy:async()=>({Component:(await import('../features/staff/pages/UserDetailsPage')).default})},
  {path:'/clinic/roles',handle:{permissions:[PERMISSIONS.rolesRead]},lazy:async()=>({Component:(await import('../features/staff/pages/RolesListPage')).default})},
  {path:'/clinic/roles/new',handle:{permissions:[PERMISSIONS.rolesRead,PERMISSIONS.rolesManage]},lazy:async()=>({Component:(await import('../features/staff/pages/RolesListPage')).default})},
  {path:'/clinic/roles/:roleId/:tab?',handle:{permissions:[PERMISSIONS.rolesRead]},lazy:async()=>({Component:(await import('../features/staff/pages/RoleDetailsPage')).default})},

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
  { path:'/clinic/doctors/new', handle:{permissions:[PERMISSIONS.doctorsRead,PERMISSIONS.doctorsCreate,PERMISSIONS.usersCreate]}, lazy:async()=>({Component:(await import('../features/doctors/pages/DoctorsListPage')).default}) },
  { path:'/clinic/doctors/:doctorId/:tab?', handle:{permissions:[PERMISSIONS.doctorsRead]}, lazy:async()=>({Component:(await import('../features/doctors/pages/DoctorProfilePage')).default}) },
  { path:'/clinic/branches', handle:{permissions:[PERMISSIONS.branchesRead]}, lazy:async()=>({Component:(await import('../features/branches/pages/BranchesListPage')).default}) },
  { path:'/clinic/branches/:branchId/:tab?', handle:{permissions:[PERMISSIONS.branchesRead]}, lazy:async()=>({Component:(await import('../features/branches/pages/BranchDetailsPage')).default}) },
  { path:'/clinic/specialties', handle:{permissions:[PERMISSIONS.specialtiesRead]}, lazy:async()=>({Component:(await import('../features/specialties/pages/SpecialtiesPage')).default}) },
  { path:'/clinic/visit-types', handle:{permissions:[PERMISSIONS.visitTypesRead]}, lazy:async()=>({Component:(await import('../features/visit-types/pages/VisitTypesPage')).default}) },
  { path:'/clinic/scheduling', handle:{permissions:[PERMISSIONS.schedulingRead]}, lazy:async()=>({Component:(await import('../features/scheduling/pages/SchedulingSettingsPage')).default}) },
  { path:'/clinic/online-booking', handle:{permissions:[PERMISSIONS.onlineBookingRead]}, lazy:async()=>({Component:(await import('../features/online-booking/pages/OnlineBookingPage')).default}) },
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
