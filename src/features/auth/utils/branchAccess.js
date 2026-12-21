import {doctors} from '../../appointments/constants/appointments'

export const branchSelectionPath = '/auth/select-branch'

export function hasClinicWideAccess(user) {
  const role = user?.role?.replace(/[\s_-]/g, '').toLowerCase()
  return ['clinicowner', 'clinicadmin'].includes(role) || !!user?.permissions?.includes('clinic.access_all_branches')
}

export function clinicDestination(requested) {
  return typeof requested === 'string' && requested.startsWith('/clinic/') ? requested : '/clinic/overview'
}

// Presentation filtering for the local preview. Server-side branch authorization is separate.
export function scopeEncounterRecords(records, branchName) {
  if (!branchName) return records
  return {
    ...records,
    appointments: records.appointments.filter(record => (record.branch ?? doctors.find(doctor => doctor.id === record.doctorId)?.branch) === branchName),
    visits: records.visits?.filter(record => record.branch === branchName),
  }
}
