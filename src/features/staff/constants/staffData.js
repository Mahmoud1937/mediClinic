export const branches = [
  {name:'Downtown',isActive:true,managerId:'user-hesham-fathy'},
  {name:'Northgate',isActive:true}, {name:'Riverside',isActive:true}, {name:'Old Town',isActive:false},
]
export const roleFor = (directory,user) => directory.roles.find(role=>role.id===user.roleId)
export const userName = (user,arabic) => arabic ? user.nameAr || user.name : user.name
export const receptionistPermissions = ['patients.view','patients.create','patients.update','patients.manage_contacts','appointments.view','appointments.create','appointments.approve','appointments.reschedule','appointments.cancel','appointments.check_in','visits.view','invoices.view','invoices.create','invoices.update','payments.view','payments.create','notifications.view']
const extraUsers = [
  ['ahmed-lotfy','Ahmed Lotfy','أحمد لطفي','Receptionist',['Northgate']],
  ['hesham-fathy','Hesham Fathy','هشام فتحي','Branch Manager',['Downtown']],
  ['mai-ibrahim','Mai Ibrahim','مي إبراهيم','Receptionist',['Downtown','Riverside']],
  ['omar-saleh','Omar Saleh','عمر صالح','Receptionist',['Downtown'],false],
  ['sara-nabil','Sara Nabil','سارة نبيل','Front Desk (retired)',['Northgate']],
  ['tarek-mounir','Tarek Mounir','طارق منير','Receptionist',[]],
]
// Add account metadata once without replacing existing doctors, users or specialties.
export function hydrateStaff(directory,permissions) {
  if(directory.staffVersion)return directory
  directory.roles ??= [
    {id:'branch-manager',name:'Branch Manager',code:'BRANCH_MANAGER',isActive:true,permissions:[...receptionistPermissions,'staff.assign_branches'],history:[]},
    {id:'clinic-admin',name:'Clinic Admin',code:'CLINIC_ADMIN',isActive:true,permissions:[...permissions],history:[]},
    {id:'doctor',name:'Doctor',code:'DOCTOR',isActive:true,permissions:permissions.filter(code=>/^(patients|appointments|visits|consultations|vitals|diagnoses|diagnostic_orders|attachments|consents|treatment_plans|prescriptions)\./.test(code)),history:[]},
    {id:'receptionist',name:'Receptionist',code:'RECEPTIONIST',isActive:true,permissions:[...receptionistPermissions],history:[]},
    {id:'front-desk-old',name:'Front Desk (retired)',code:'FRONT_DESK_OLD',isActive:false,permissions:[...receptionistPermissions],history:[]},
  ]
  for(const [id,name,nameAr,role,assigned,isActive=true] of extraUsers) {
    if(!directory.users.some(user=>user.id==='user-'+id))directory.users.push({id:'user-'+id,name,nameAr,email:id.replaceAll('-','.')+'@alnoor.example',role,branches:assigned,isActive})
  }
  for(const user of directory.users){
    user.roleId ??= directory.roles.find(role=>role.name===user.role)?.id
    user.phone ??= ''; user.createdAt ??= '2025-11-12T09:00:00.000Z';user.history ??= []
    user.branchDates ??= Object.fromEntries(user.branches.map(branch=>[branch,user.createdAt]))
  }
  directory.staffVersion=1
  return directory
}
