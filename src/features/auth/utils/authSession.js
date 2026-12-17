import { PERMISSIONS } from '../constants/permissionCodes'
const key = 'clinic-auth-preview-v1'
export const previewEnabled = import.meta.env.DEV || import.meta.env.VITE_ENABLE_PREVIEW === 'true'
const listeners = new Set()
function readStoredSession() {
  if (!previewEnabled) return null
  for (const store of ['sessionStorage', 'localStorage']) {
    try {
      const storage = window[store]
      const item = JSON.parse(storage.getItem(key))
      if (item?.mode === 'preview' && item.expiresAt > Date.now() && typeof item.user?.id === 'string'
        && Array.isArray(item.user.permissions) && item.user.permissions.every(value => typeof value === 'string')) {
        // Migrate existing browser-only admin fixtures once when this feature is added.
        if (item.user.role === 'ClinicAdmin' && !item.directoryPermissionsVersion) {
          item.user.permissions = [...new Set([...item.user.permissions, PERMISSIONS.doctorsRead, PERMISSIONS.doctorsCreate, PERMISSIONS.doctorsUpdate, PERMISSIONS.specialtiesRead, PERMISSIONS.specialtiesUpdate])]
          item.directoryPermissionsVersion = 1
          try { storage.setItem(key, JSON.stringify(item)) } catch { /* Keep the migrated preview session in memory. */ }
        }
        if(item.user.role==='ClinicAdmin'&&!item.visitsPermissionsVersion){
          item.user.permissions=[...new Set([...item.user.permissions,PERMISSIONS.visitsRead,PERMISSIONS.visitsCreate,PERMISSIONS.visitsUpdate,PERMISSIONS.invoicesCreate])]
          item.visitsPermissionsVersion=1
          try{storage.setItem(key,JSON.stringify(item))}catch{ /* Keep the migrated local preview in memory. */ }
        }
        return item
      }
    } catch { /* Ignore expired or invalid preview sessions. */ }
  }
  return null
}
let current = readStoredSession()
export const getSessionSnapshot = () => current
function emit() { for (const listener of listeners) listener() }
export function subscribeSession(listener) { listeners.add(listener); return () => listeners.delete(listener) }
export function saveSession(session, remember) {
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(key, JSON.stringify(session))
  try { (remember ? sessionStorage : localStorage).removeItem(key) } catch { /* The selected store still contains the current session. */ }
  current = session; emit()
}
export function clearSession() {
  for (const store of ['sessionStorage', 'localStorage']) { try { window[store].removeItem(key) } catch { /* Always clear in-memory authentication. */ } }
  current = null; emit()
}
export function requirePermission(permission) {
  if (!current || current.expiresAt <= Date.now()) return 'unauthorized'
  return current.user.permissions.includes(permission) ? null : 'forbidden'
}
window.addEventListener('storage', event => { if (event.key === key || event.key === null) { current = readStoredSession(); emit() } })
