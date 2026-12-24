import AppError from '../../../shared/utils/AppError'
import { getSessionSnapshot, requirePermission } from '../../auth/utils/authSession'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import { clinicProfileStorageKey } from '../../clinic-profile/constants/clinicProfile'
import { onlineBookingStorageKey } from '../constants/onlineBooking'
import { onlineBookingSchema } from '../schema/onlineBookingSchema'

function guard(permission) {
  const denied = requirePermission(permission)
  if (denied) throw new AppError(denied)
}

const storageKey = () => `${onlineBookingStorageKey}:${getSessionSnapshot().user.clinicId}`

function isClinicClosed() {
  try { return JSON.parse(localStorage.getItem(clinicProfileStorageKey))?.status === 'Closed' } catch { return false }
}

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey()))
    if (saved && typeof saved.isEnabled === 'boolean' && Number.isInteger(saved.windowDays) && Number.isInteger(saved.leadMinutes) && Array.isArray(saved.history)) return saved
  } catch { /* An unreadable browser record counts as not set up. */ }
  return null
}

// Local preview adapter. Replace with authenticated API calls when the backend is available.
export async function getOnlineBookingSettings() {
  guard(PERMISSIONS.onlineBookingRead)
  return read()
}

export async function saveOnlineBookingSettings(values) {
  guard(PERMISSIONS.onlineBookingUpdate)
  if (isClinicClosed()) throw new AppError('forbidden')
  const input = onlineBookingSchema.parse(values)
  const current = read()
  const next = { ...input, windowDays: Number(input.windowDays), leadMinutes: Number(input.leadMinutes) }
  if (current && Object.keys(next).every(name => current[name] === next[name])) return current
  const entry = { id: crypto.randomUUID(), ...next, actor: getSessionSnapshot().user.name ?? 'Clinic Admin', at: new Date().toISOString() }
  const settings = { ...next, history: [entry, ...(current?.history ?? [])] }
  try { localStorage.setItem(storageKey(), JSON.stringify(settings)) } catch { throw new AppError('storage') }
  return settings
}
