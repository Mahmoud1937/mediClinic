export const directoryQueryKey = ['clinic-directory']
export const clinicalRanks = ['Specialist', 'Consultant', 'Professor']
export const academicTitles = ['AssistantLecturer', 'Lecturer', 'Professor']
export const countries = ['Egypt', 'United Kingdom', 'United States', 'Saudi Arabia', 'United Arab Emirates', 'France', 'Germany']
export const directoryYear = new Date().getFullYear()
const catalog = [
  ['im','Internal Medicine','الباطنة','IM',2],['ped','Pediatrics','طب الأطفال','PED',1],
  ['derm','Dermatology','الجلدية','DERM',1],['ortho-d','Orthodontics','تقويم الأسنان','ORTHO-D',0],
  ['card','Cardiology','أمراض القلب','CARD',1],['orth','Orthopedics','العظام','ORTH',0],
  ['gyn','Gynecology','النساء والتوليد','GYN',0],['ent','ENT','الأنف والأذن والحنجرة','ENT',0],
  ['oph','Ophthalmology','طب العيون','OPH',0],['dent','General Dentistry','طب الأسنان العام','DENT',0],
  ['neur','Neurology','المخ والأعصاب','NEUR',0],['phys','Physiotherapy','العلاج الطبيعي','PHYS',0],
]
const rows = [
  ['hana-mansour','Dr. Hana Mansour','د. هناء منصور','gyn','Consultant','Lecturer','EMS-40934',['Riverside']],
  ['karim-saleh','Dr. Karim Saleh','د. كريم صالح','orth','Specialist','','EMS-40797',['Riverside']],
  ['layla-haddad','Dr. Layla Haddad','د. ليلى حداد','im','Consultant','Lecturer','EMS-40112',['Downtown','Northgate']],
  ['mona-farouk','Dr. Mona Farouk','د. منى فاروق','card','Professor','','EMS-40660',['Northgate']],
  ['omar-nasser','Dr. Omar Nasser','د. عمر ناصر','ped','Specialist','','EMS-40249',['Downtown']],
  ['sara-khalil','Dr. Sara Khalil','د. سارة خليل','derm','Specialist','','EMS-40386',['Downtown','Riverside']],
  ['tarek-aziz','Dr. Tarek Aziz','د. طارق عزيز','ent','Specialist','','EMS-41071',['Northgate']],
  ['youssef-amin','Dr. Youssef Amin','د. يوسف أمين','ortho-d','Consultant','Lecturer','EMS-40523',['Northgate']],
]
export const seedBranches = [
  {id:'branch-downtown',name:'Downtown',nameAr:'وسط البلد',code:'DT',address:'',phone:'',managerId:'user-hesham-fathy',isActive:true,createdAt:'2025-11-12T09:00:00.000Z',history:[]},
  {id:'branch-northgate',name:'Northgate',nameAr:'الشمال',code:'NG',address:'',phone:'',managerId:'',isActive:true,createdAt:'2025-11-12T09:00:00.000Z',history:[]},
  {id:'branch-riverside',name:'Riverside',nameAr:'الكورنيش',code:'RS',address:'',phone:'',managerId:'',isActive:true,createdAt:'2025-11-12T09:00:00.000Z',history:[]},
  {id:'branch-old-town',name:'Old Town',nameAr:'البلد القديمة',code:'OT',address:'',phone:'',managerId:'',isActive:false,createdAt:'2025-11-12T09:00:00.000Z',history:[]},
]
export const initialDirectory = {
  branches: seedBranches,
  specialties: catalog.map(([id,name,nameAr,code,serviceCount],index)=>({id,name,nameAr,code,serviceCount,isEnabled:index<8})),
  users: [...rows.map(([id,name,nameAr,,,,,branches])=>({id:'user-'+id,name,nameAr,email:id.replace('-','.')+'@alnoor.example',role:'Doctor',isActive:true,branches})),
    {id:'user-eman',name:'Dr. Eman Soliman',nameAr:'د. إيمان سليمان',email:'eman.soliman@alnoor.example',role:'Doctor',isActive:true,branches:['Downtown']},
    {id:'user-nour',name:'Dr. Nour Adel',nameAr:'د. نور عادل',email:'nour.adel@alnoor.example',role:'Doctor',isActive:true,branches:['Northgate']}],
  doctors: rows.map(([id,,,specialtyId,clinicalRank,academicTitle,licenseNumber])=>({
    id,userId:'user-'+id,specialtyId,clinicalRank,academicTitle,licenseNumber,isActive:true,
    bio:id==='layla-haddad'?'Internal medicine consultant focused on diabetes and hypertension care.':'',
    weeklyHours:id==='layla-haddad'?6:0,history:[],
    education:id==='layla-haddad'?[
      {id:'edu-1',degree:'MD Internal Medicine',universityName:'Ain Shams University',facultyName:'Faculty of Medicine',graduationYear:'2013',country:'Egypt'},
      {id:'edu-2',degree:'MSc Internal Medicine',universityName:'Cairo University',facultyName:'Faculty of Medicine',graduationYear:'2010',country:'Egypt'},
      {id:'edu-3',degree:'MBBCh',universityName:'Cairo University',facultyName:'Faculty of Medicine',graduationYear:'2006',country:'Egypt'},
    ]:[],
    experience:id==='layla-haddad'?[
      {id:'exp-1',position:'Consultant',organizationName:'Al Noor Medical Group',fromYear:'2016',toYear:'',isCurrent:true,description:'Leads the internal medicine clinic.'},
      {id:'exp-2',position:'Internal Medicine Specialist',organizationName:'Ain Shams University Hospitals',fromYear:'2011',toYear:'2016',isCurrent:false,description:'Inpatient wards and the diabetes outpatient clinic.'},
      {id:'exp-3',position:'Resident',organizationName:'Kasr Al Ainy Hospital',fromYear:'2007',toYear:'2011',isCurrent:false,description:''},
    ]:[],
  })),
}
export function doctorUser(directory, doctor) { return directory.users.find(user=>user.id===doctor.userId) }
export function doctorSpecialty(directory, doctor) { return directory.specialties.find(item=>item.id===doctor.specialtyId) }
export function eligibleDoctorUsers(directory) { return directory.users.filter(user=>user.isActive && user.role==='Doctor' && !directory.doctors.some(doctor=>doctor.userId===user.id)) }
