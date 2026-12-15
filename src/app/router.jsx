import { createBrowserRouter, Navigate } from 'react-router-dom'
import AuthScreen from '../features/auth/AuthScreen'
import { authPaths, resetPages } from '../features/auth/constants/authRoutes'
import LoginPage from '../features/auth/pages/LoginPage'
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage'

const router = createBrowserRouter([
  { index: true, element: <Navigate to={authPaths.login} replace /> },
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
