import {PERMISSIONS} from './permissionCodes'

// Local UI previews, loaded only through the existing development preview adapter.
export const staffPreviewAccounts = [
  {id:'user-mai-ibrahim', name:'Mai Ibrahim', email:'receptionist@clinic.com', password:'123456', role:'Receptionist',
    permissions:[PERMISSIONS.notificationsRead,PERMISSIONS.patientsRead,PERMISSIONS.patientsUpdate,PERMISSIONS.patientsContacts,PERMISSIONS.overview,PERMISSIONS.appointmentsRead,PERMISSIONS.appointmentsCreate,PERMISSIONS.appointmentsUpdate,PERMISSIONS.patientsCreate,PERMISSIONS.messagesSend,PERMISSIONS.visitsRead,PERMISSIONS.visitsCreate]},
  {id:'user-layla-haddad', name:'Dr. Layla Haddad', email:'doctor@clinic.com', password:'123456', role:'Doctor',
    permissions:[PERMISSIONS.notificationsRead,PERMISSIONS.patientsRead,PERMISSIONS.patientsUpdate,PERMISSIONS.overview,PERMISSIONS.appointmentsRead,PERMISSIONS.visitsRead,PERMISSIONS.visitsUpdate]},
]


