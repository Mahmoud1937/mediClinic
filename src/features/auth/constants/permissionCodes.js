export const PERMISSIONS = {
  visitsRead:'visits.read',visitsCreate:'visits.create',visitsUpdate:'visits.update',invoicesCreate:'invoices.create',
  doctorsRead:'doctors.read', doctorsCreate:'doctors.create', doctorsUpdate:'doctors.update',
  specialtiesRead:'specialties.read', specialtiesUpdate:'specialties.update',
  overview: 'clinic.overview.read', profileRead: 'clinic.profile.read', profileUpdate: 'clinic.profile.update',
  appointmentsRead: 'appointments.read', appointmentsCreate: 'appointments.create',
  appointmentsUpdate: 'appointments.update', patientsCreate: 'patients.create', messagesSend: 'messages.send',
}
export const previewPermissions = Object.values(PERMISSIONS)
