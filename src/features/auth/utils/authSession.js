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
        if(item.user.role==='ClinicAdmin'&&!item.staffPermissionsVersion){
          item.user.permissions=[...new Set([...item.user.permissions,PERMISSIONS.usersRead,PERMISSIONS.usersCreate,PERMISSIONS.usersUpdate,PERMISSIONS.usersDeactivate,PERMISSIONS.rolesRead,PERMISSIONS.rolesManage,PERMISSIONS.staffAssign])]
          item.staffPermissionsVersion=1
          try{storage.setItem(key,JSON.stringify(item))}catch{ /* Keep the migrated local preview in memory. */ }
        }
        if(item.user.role==='ClinicAdmin'&&!item.branchesPermissionsVersion){
          item.user.permissions=[...new Set([...item.user.permissions,PERMISSIONS.branchesRead,PERMISSIONS.branchesCreate,PERMISSIONS.branchesUpdate,PERMISSIONS.branchesManageHours])]
          item.branchesPermissionsVersion=1
          try{storage.setItem(key,JSON.stringify(item))}catch{ /* Keep the migrated local preview in memory. */ }
        }
        if(!item.patientsPermissionsVersion){
          const grants=item.user.role==='ClinicAdmin'||item.user.role==='ClinicOwner'?[PERMISSIONS.patientsRead,PERMISSIONS.patientsUpdate,PERMISSIONS.patientsArchive,PERMISSIONS.patientsContacts]:item.user.role==='Receptionist'?[PERMISSIONS.patientsRead,PERMISSIONS.patientsUpdate,PERMISSIONS.patientsContacts]:item.user.role==='Doctor'?[PERMISSIONS.patientsRead,PERMISSIONS.patientsUpdate]:[]
          item.user.permissions=[...new Set([...item.user.permissions,...grants])];item.patientsPermissionsVersion=1
          try{storage.setItem(key,JSON.stringify(item))}catch{ /* Keep the preview session in memory. */ }
        }
        if(item.user.role==='ClinicAdmin'&&!item.onlineBookingPermissionsVersion){
          item.user.permissions=[...new Set([...item.user.permissions,PERMISSIONS.onlineBookingRead,PERMISSIONS.onlineBookingUpdate])]
          item.onlineBookingPermissionsVersion=1
          try{storage.setItem(key,JSON.stringify(item))}catch{ /* Keep the migrated local preview in memory. */ }
        }
        if(item.user.role==='ClinicAdmin'&&!item.schedulingPermissionsVersion){
          item.user.permissions=[...new Set([...item.user.permissions,PERMISSIONS.schedulingRead,PERMISSIONS.schedulingUpdate])]
          item.schedulingPermissionsVersion=1
          try{storage.setItem(key,JSON.stringify(item))}catch{ /* Keep the migrated local preview in memory. */ }
        }
        if(item.user.role==='ClinicAdmin'&&!item.visitTypesPermissionsVersion){
          item.user.permissions=[...new Set([...item.user.permissions,PERMISSIONS.visitTypesRead,PERMISSIONS.visitTypesUpdate])]
          item.visitTypesPermissionsVersion=1
          try{storage.setItem(key,JSON.stringify(item))}catch{ /* Keep the migrated local preview in memory. */ }
        }
        if(!item.notificationsPermissionsVersion){
          item.user.permissions=[...new Set([...item.user.permissions,PERMISSIONS.notificationsRead])];item.notificationsPermissionsVersion=1
          try{storage.setItem(key,JSON.stringify(item))}catch{ /* Keep the preview session in memory. */ }
        }
        if(item.user.role==='ClinicAdmin'&&!item.servicesPermissionsVersion){
          item.user.permissions=[...new Set([...item.user.permissions,PERMISSIONS.servicesRead,PERMISSIONS.servicesManage,PERMISSIONS.pricesManage])];item.servicesPermissionsVersion=1
          try{storage.setItem(key,JSON.stringify(item))}catch{ /* Keep the migrated preview session in memory. */ }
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
