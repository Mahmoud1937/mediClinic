export const PERMISSIONS = {
  servicesRead:'services.view',servicesManage:'services.manage',pricesManage:'prices.manage',
  notificationsRead:'notifications.view',
  patientsRead:'patients.view',patientsUpdate:'patients.update',patientsArchive:'patients.archive',patientsContacts:'patients.manage_contacts',
  usersRead:'users.view',usersCreate:'users.create',usersUpdate:'users.update',usersDeactivate:'users.deactivate',
  rolesRead:'roles.view',rolesManage:'roles.manage',staffAssign:'staff.assign_branches',
  visitsRead:'visits.read',visitsCreate:'visits.create',visitsUpdate:'visits.update',invoicesCreate:'invoices.create',
  doctorsRead:'doctors.read', doctorsCreate:'doctors.create', doctorsUpdate:'doctors.update',
  specialtiesRead:'specialties.read', specialtiesUpdate:'specialties.update',
  branchesRead:'branches.view', branchesCreate:'branches.create', branchesUpdate:'branches.update', branchesManageHours:'branches.manage_hours',
  visitTypesRead:'visit_types.view', visitTypesUpdate:'visit_types.update',
  onlineBookingRead:'online_booking.view', onlineBookingUpdate:'online_booking.update',
  schedulingRead:'scheduling.view', schedulingUpdate:'scheduling.update',
  overview: 'clinic.overview.read', profileRead: 'clinic.profile.read', profileUpdate: 'clinic.profile.update',
  appointmentsRead: 'appointments.read', appointmentsCreate: 'appointments.create',
  appointmentsUpdate: 'appointments.update', patientsCreate: 'patients.create', messagesSend: 'messages.send',
}
export const previewPermissions = Object.values(PERMISSIONS)
