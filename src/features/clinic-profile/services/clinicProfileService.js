import AppError from '../../../shared/utils/AppError'
import { requirePermission } from '../../auth/utils/authSession'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import { clinicProfileStorageKey, initialClinicProfile } from '../constants/clinicProfile'

function isProfile(record) {
  return record && typeof record.name === 'string' && typeof record.slug === 'string'
    && typeof record.phone === 'string' && ['Active', 'Suspended', 'Closed'].includes(record.status)
    && Number.isInteger(record.activeBranches) && Array.isArray(record.history)
    && record.history.every(entry => entry.id && Array.isArray(entry.fields) && typeof entry.at === 'string')
    && (record.logo === null || (typeof record.logo?.dataUrl === 'string' && record.logo.dataUrl.startsWith('data:image/')))
}

// Local preview adapter. Replace these operations with authenticated API calls when the backend is available.
export async function getClinicProfile() {
  const denied = requirePermission(PERMISSIONS.profileRead)
  if (denied) throw new AppError(denied)
  try {
    const saved = JSON.parse(localStorage.getItem(clinicProfileStorageKey))
    if (isProfile(saved)) return saved
  } catch { /* An unavailable or outdated browser record falls back to the design reference. */ }
  return structuredClone(initialClinicProfile)
}

export async function updateClinicProfile({ values, logo }) {
  const denied = requirePermission(PERMISSIONS.profileUpdate)
  if (denied) throw new AppError(denied)
  const current = await getClinicProfile()
  const fields = ['name', 'status', 'phone'].filter(field => values[field] !== current[field])
  if (logo?.dataUrl !== current.logo?.dataUrl) fields.push('logo')
  const profile = {
    ...current, ...values, logo,
    history: fields.length ? [{
      id: crypto.randomUUID(), fields, actor: 'Rana Adel', initials: 'RA',
      at: new Date().toISOString(), kind: 'updated',
    }, ...current.history] : current.history,
  }
  // Do not report a successful save if browser storage rejects it.
  try { localStorage.setItem(clinicProfileStorageKey, JSON.stringify(profile)) } catch { throw new AppError('storage') }
  return profile
}
