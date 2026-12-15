export const authPaths = {
  login: '/login',
  'login-error': '/login/error',
  'login-check': '/login/check',
  'forgot-password': '/forgot-password',
  'reset-password': '/reset-password',
  'reset-complete': '/login/reset-complete',
  'reset-help': '/reset-password/help',
}

export const resetPages = new Set(['forgot-password', 'reset-password', 'reset-help'])
