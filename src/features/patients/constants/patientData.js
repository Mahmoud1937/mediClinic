export const patientRecordsKey=['patients','records']
export const patientTabs=[['overview','Overview','نظرة عامة'],['appointments','Appointments','المواعيد'],['history','Medical history','التاريخ الطبي'],['allergies','Allergies and conditions','الحساسية والحالات'],['contacts','Contacts','جهات الاتصال'],['documents','Documents','المستندات'],['plans','Plans and consents','الخطط والموافقات'],['billing','Billing','الفواتير']]
export const fileTypes=['Lab result','Imaging','Report','Prescription','Other']
export const dateText=(value,arabic=false)=>value?new Date(value.length===10?value+'T12:00:00':value).toLocaleDateString(arabic?'ar-EG':'en-US',{month:'short',day:'numeric',year:'numeric'}):'—'
export const isArchived=patient=>patient.isArchived===true||!!patient.archivedAt||String(patient.status).toLowerCase()==='archived'
export function patientAge(patient){if(!patient.birthDate)return patient.age;const today=new Date(),dob=new Date(patient.birthDate);return today.getFullYear()-dob.getFullYear()-(today.getMonth()<dob.getMonth()||today.getMonth()===dob.getMonth()&&today.getDate()<dob.getDate()?1:0)}
export function hydratePatient(patient){
  const base={contacts:[],allergies:[],conditions:[],documents:[],uploadRequests:[],consents:[],messages:[],audit:[],passport:'',nationalId:'',birthDate:'',registeredAt:'',...patient}
  if(patient.id==='nour-ibrahim'&&!patient.patientProfileVersion){
    base.birthDate||='1997-03-04';base.nationalId||='29703041201845';base.registeredAt||='2025-01-12T10:04:00'
    base.allergies=patient.allergies??[{id:'allergy-penicillin',substance:'Penicillin',reaction:'Hives, swelling',severity:'Severe',notes:'Confirmed by hospital report 2023',isActive:true},{id:'allergy-peanuts',substance:'Peanuts',reaction:'Itching',severity:'Moderate',notes:'',isActive:true},{id:'allergy-latex',substance:'Latex',reaction:'Skin rash',severity:'Mild',notes:'Reported in 2019, not seen since',isActive:false}]
    base.conditions=patient.conditions??[{id:'condition-asthma',name:'Asthma',onset:'2015-06-10',status:'Active',notes:'Mild intermittent'},{id:'condition-anemia',name:'Iron deficiency anemia',onset:'2026-08-30',status:'Active',notes:'On iron supplements'},{id:'condition-appendicitis',name:'Appendicitis',onset:'2012-02-02',status:'Resolved',notes:'Appendectomy 2012'}]
    base.contacts=patient.contacts??[{id:'contact-ibrahim',name:'Ibrahim Adel',relationship:'Father',phone:'+20 100 663 2201',guardian:false,emergency:true},{id:'contact-salma',name:'Salma Mahmoud',relationship:'Mother',phone:'+20 122 774 5510',guardian:true,emergency:false}]
  }
  base.patientProfileVersion=1
  return base
}
