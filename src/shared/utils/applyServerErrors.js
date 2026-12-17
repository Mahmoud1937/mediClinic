import getErrorMessage from './getErrorMessage'

export default function applyServerErrors(error, setError) {
  if (!setError) return
  const fields = error?.fields ?? error?.response?.data?.errors
  if (!fields || typeof fields !== 'object' || Array.isArray(fields)) return
  for (const [name, value] of Object.entries(fields)) {
    setError(name, { type: 'server', message: typeof value === 'string' && !error?.code ? value : getErrorMessage({ code: typeof value === 'string' ? value : error.code }) })
  }
}
