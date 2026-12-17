import {referenceDate} from '../../appointments/constants/appointments'
export const visitsQueryKey=['visits','records']
export const visitStatuses=['Waiting','InProgress','Completed','Cancelled']
export const graceMinutes=15
export const latePolicy='FitInWhenAvailable'
export const sampleNow=referenceDate+'T11:05:00'
export function visitNow(){return new Date().toISOString()}
export function displayTime(value,arabic=false){return value?new Intl.DateTimeFormat(arabic?'ar-EG':'en-GB',{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(value)):'—'}
export function localDay(value){const d=new Date(value);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function elapsedMinutes(from,to){return from&&to?Math.max(0,Math.floor((new Date(to)-new Date(from))/60000)):null}
export function queueNow(date){return date===referenceDate?sampleNow:visitNow()}
const seeds=[
 ['kareem-said','karim','Waiting','10:36','','','10:40'],
 ['dina-hamed','karim','Waiting','10:52','','',''],
 ['youssef-ali','hany','Waiting','10:52','','','10:30'],
 ['laila-mostafa','karim','InProgress','09:55','10:48','','10:00'],
 ['sherif-nabil','sara','InProgress','10:48','10:58','','10:40'],
 ['mona-adel','karim','Completed','08:56','09:00','09:22','09:00'],
 ['omar-hassan','sara','Completed','09:24','09:30','09:51','09:30'],
 ['aya-mounir','karim','Completed','09:40','09:45','10:05','09:40'],
 ['tamer-ali','hany','Completed','10:02','10:05','10:21','10:00'],
 ['salma-tarek','karim','Completed','08:10','08:20','08:40','08:20'],
 ['ahmed-samy','hany','Completed','08:20','08:25','08:45',''],
 ['heba-sami','sara','Completed','08:30','08:35','08:55',''],
]
const stamp=time=>time?referenceDate+'T'+time+':00':null
export function emptyClinical(){return {consultation:[],vitals:[],diagnoses:[],orders:[],prescriptions:[],files:[],consents:[],treatmentPlans:[]}}
export function initialVisitRecords(records,preserve=false){
  const used=new Set()
  const visits=seeds.map(([patientId,doctorId,status,checked,started,ended,booked],index)=>{
    const appointment=booked?records.appointments.find(item=>item.patientId===patientId&&item.doctorId===doctorId&&['confirmed','completed'].includes(item.status)&&(!preserve||item.visit===(status==='InProgress'?'In progress':status))&&!used.has(item.id)):null
    if(appointment)used.add(appointment.id)
    const clinical=emptyClinical()
    const clinicalExample=patientId==='laila-mostafa'
    if(clinicalExample){
      clinical.consultation=[{text:'Itchy rash on both forearms for 2 weeks, worse at night.'}]
      clinical.diagnoses=[{code:'L30.9',text:'Dermatitis, unspecified',isPrimary:true},{code:'L29.8',text:'Pruritus',isPrimary:false}]
      clinical.vitals=[{text:'BP 128/82 · HR 76 · 36.8 °C · SpO₂ 98% · 64 kg'}]
      clinical.prescriptions=[{text:'Prescription recorded at this visit.'}]
    }
    const visit={id:'visit-'+patientId,appointmentId:appointment?.id??null,patientId,doctorId,
      branch:doctorId==='hany'?'Northgate':'Downtown',visitType:appointment?.visitType??'Examination',payer:appointment?.payer??'Self-pay',
      status,checkedInAt:stamp(checked),startedAt:stamp(started),endedAt:stamp(ended),scheduledAt:appointment?stamp(appointment.time):null,
      lateMinutes:appointment?Math.max(0,Math.floor((new Date(stamp(checked))-new Date(stamp(appointment.time)))/60000)):0,
      notes:'',clinical,invoice:clinicalExample?{id:'INV-2026-0412',status:'Draft',total:450,paid:false}:null,
      conditions:clinicalExample?['Diabetes type 2','Hypertension']:[],allergies:clinicalExample?['Penicillin']:[],
      previous:clinicalExample?[
        {id:'history-laila-1',date:'2026-12-02',visitType:'Examination',doctor:'Dr. Karim Nabil'},
        {id:'history-laila-2',date:'2026-10-18',visitType:'Follow-up',doctor:'Dr. Karim Nabil'},
        {id:'history-laila-3',date:'2026-08-30',visitType:'Examination',doctor:'Dr. Sara Fawzy'},
      ]:[],
      history:[{id:'seed-'+index,action:'checkedIn',at:stamp(checked),actor:'Mai Hossam'}],
    }
    if(started)visit.history.push({id:'start-'+index,action:'started',at:stamp(started),actor:'Clinic Admin'})
    if(ended)visit.history.push({id:'end-'+index,action:'completed',at:stamp(ended),actor:'Clinic Admin'})
    if(appointment){appointment.visitId=visit.id;appointment.visit=status==='InProgress'?'In progress':status;appointment.checkedInAt=visit.checkedInAt;if(status==='Completed')appointment.status='completed'}
    return visit
  })
  for(const appointment of records.appointments){
    if(!appointment.visit||used.has(appointment.id)||visits.some(visit=>visit.appointmentId===appointment.id))continue
    const status=appointment.visit==='Completed'?'Completed':appointment.visit==='In progress'?'InProgress':appointment.visit==='Cancelled'?'Cancelled':'Waiting'
    const at=appointment.checkedInAt??appointment.date+'T'+appointment.time+':00'
    const visit={id:appointment.visitId??'visit-'+appointment.id,appointmentId:appointment.id,patientId:appointment.patientId,doctorId:appointment.doctorId,
      branch:appointment.doctorId==='hany'?'Northgate':'Downtown',visitType:appointment.visitType,payer:appointment.payer,status,checkedInAt:at,
      startedAt:status!=='Waiting'?at:null,endedAt:status==='Completed'?at:null,scheduledAt:appointment.date+'T'+appointment.time+':00',
      lateMinutes:0,notes:appointment.notes??'',clinical:emptyClinical(),invoice:null,conditions:[],allergies:[],previous:[],history:[]}
    appointment.visitId=visit.id;visits.push(visit)
  }
  return visits
}

export const clinicalTabs=['summary','consultation','vitals','diagnoses','orders','prescriptions','files','consents','treatmentPlans']
