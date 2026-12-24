import AppError from '../../../shared/utils/AppError'
import { getSessionSnapshot, requirePermission } from '../../auth/utils/authSession'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import { clinicProfileStorageKey } from '../../clinic-profile/constants/clinicProfile'
import { schedulingStorageKey } from '../constants/scheduling'
import { schedulingSchema } from '../schema/schedulingSchema'

function guard(permission) {
  const denied = requirePermission(permission)
  if (denied) throw new AppError(denied)
}

const storageKey = () => `${schedulingStorageKey}:${getSessionSnapshot().user.clinicId}`

function isClinicClosed() {
  try { return JSON.parse(localStorage.getItem(clinicProfileStorageKey))?.status === 'Closed' } catch { return false }
}

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey()))
    if (saved && Number.isInteger(saved.graceMinutes) && typeof saved.latePolicy === 'string' && Array.isArray(saved.history)) return saved
  } catch { /* An unreadable browser record counts as not set up. */ }
  return null
}

// Local preview adapter. Replace with authenticated API calls when the backend is available.
export async function getSchedulingSettings() {
  guard(PERMISSIONS.schedulingRead)
  return read()
}

export async function saveSchedulingSettings(values) {
  guard(PERMISSIONS.schedulingUpdate)
  if (isClinicClosed()) throw new AppError('forbidden')
  const input = schedulingSchema.parse(values)
  const current = read()
  const next = { graceMinutes: Number(input.graceMinutes), latePolicy: input.latePolicy }
  if (current && current.graceMinutes === next.graceMinutes && current.latePolicy === next.latePolicy) return current
  const entry = { id: crypto.randomUUID(), ...next, actor: getSessionSnapshot().user.name ?? 'Clinic Admin', at: new Date().toISOString() }
  const settings = { ...next, history: [entry, ...(current?.history ?? [])] }
  try { localStorage.setItem(storageKey(), JSON.stringify(settings)) } catch { throw new AppError('storage') }
  return settings
}
