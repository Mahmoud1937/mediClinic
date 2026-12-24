import AppError from '../../../shared/utils/AppError'
import { getSessionSnapshot, requirePermission } from '../../auth/utils/authSession'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import { clinicProfileStorageKey } from '../../clinic-profile/constants/clinicProfile'
import { visitTypesStorageKey } from '../constants/visitTypes'
import { visitTypeSchema } from '../schema/visitTypeSchema'

function guard(permission) {
  const denied = requirePermission(permission)
  if (denied) throw new AppError(denied)
}
function guardWrite() {
  guard(PERMISSIONS.visitTypesUpdate)
  let status
  try { status = JSON.parse(localStorage.getItem(clinicProfileStorageKey))?.status } catch { /* No stored profile means the clinic is open. */ }
  if (status === 'Closed') throw new AppError('forbidden')
}
const storageKey = () => `${visitTypesStorageKey}:${getSessionSnapshot().user.clinicId}`
const empty = () => ({ defaults: {}, overrides: [], history: [] })

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey()))
    if (saved?.defaults && Array.isArray(saved.overrides) && Array.isArray(saved.history)) return saved
  } catch { /* An unreadable browser record counts as not set up. */ }
  return empty()
}
function write(data, entry) {
  const next = { ...data, history: [{ id: crypto.randomUUID(), actor: getSessionSnapshot().user.name ?? 'Clinic Admin', at: new Date().toISOString(), ...entry }, ...data.history] }
  try { localStorage.setItem(storageKey(), JSON.stringify(next)) } catch { throw new AppError('storage') }
  return next
}
function toRecord(input) {
  return {
    isEnabled: input.isEnabled,
    durationMinutes: Number(input.duration),
    price: input.charge === 'free' ? 0 : Number(input.price),
    days: input.type === 'Examination' || !input.days ? null : Number(input.days),
  }
}

// Local preview adapter. Replace with authenticated API calls when the backend is available.
export async function getVisitTypes() {
  guard(PERMISSIONS.visitTypesRead)
  return read()
}

export async function saveClinicDefault(values) {
  guardWrite()
  const input = visitTypeSchema.parse(values)
  const data = read()
  const action = data.defaults[input.type] ? 'updated' : 'created'
  return write({ ...data, defaults: { ...data.defaults, [input.type]: toRecord(input) } }, { action, type: input.type })
}

export async function saveOverride({ id, doctorName, ...values }) {
  guardWrite()
  const input = visitTypeSchema.parse(values)
  if (!input.doctorId) throw new AppError('doctor', { doctorId: 'doctor' })
  const data = read()
  if (id && !data.overrides.some(item => item.id === id)) throw new AppError('recordMissing')
  if (data.overrides.some(item => item.id !== id && item.doctorId === input.doctorId && item.type === input.type)) throw new AppError('overrideExists', { type: 'overrideExists' })
  const record = { id: id ?? crypto.randomUUID(), doctorId: input.doctorId, type: input.type, ...toRecord(input) }
  const overrides = id ? data.overrides.map(item => item.id === id ? record : item) : [...data.overrides, record]
  return write({ ...data, overrides }, { action: id ? 'updated' : 'created', type: input.type, doctorName })
}

export async function removeOverride({ id, doctorName }) {
  guardWrite()
  const data = read()
  const target = data.overrides.find(item => item.id === id)
  if (!target) throw new AppError('recordMissing')
  return write({ ...data, overrides: data.overrides.filter(item => item.id !== id) }, { action: 'deleted', type: target.type, doctorName })
}
