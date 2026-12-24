// Run with an isolated headless Chrome profile and the Vite development server; no build.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const base=process.env.CLINIC_BASE_URL??'http://127.0.0.1:5174'
const tabs=await fetch(`${process.env.CHROME_DEBUG_URL??'http://127.0.0.1:9224'}/json/list`).then(response=>response.json())
const socket=new WebSocket(tabs.find(tab=>tab.type==='page').webSocketDebuggerUrl)
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}))
let nextId=0
const pending=new Map(),errors=[]
socket.addEventListener('message',event=>{const message=JSON.parse(event.data);if(message.method==='Runtime.exceptionThrown')errors.push(message.params.exceptionDetails.exception?.description??message.params.exceptionDetails.text);const request=pending.get(message.id);if(request){pending.delete(message.id);clearTimeout(request.timer);if(message.error)request.reject(message.error);else request.resolve(message.result)}})
function send(method,params={}){return new Promise((resolve,reject)=>{const id=++nextId,timer=setTimeout(()=>{pending.delete(id);reject(new Error('CDP timeout: '+method))},20000);pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}))})}
async function evaluate(expression){const result=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw new Error(result.exceptionDetails.exception?.description??result.exceptionDetails.text);return result.result.value}
async function until(expression){for(let i=0;i<100;i++){if(await evaluate(expression))return;await new Promise(resolve=>setTimeout(resolve,100))}throw new Error('Timed out: '+expression)}
async function visit(path){await send('Page.navigate',{url:base+path});await until(`location.pathname===${JSON.stringify(path)}&&document.readyState==='complete'`)}
async function click(selector){await evaluate(`(()=>{const target=document.querySelector(${JSON.stringify(selector)});if(!target)throw Error(${JSON.stringify('Missing '+selector)});target.click()})()`);await evaluate('new Promise(resolve=>requestAnimationFrame(resolve))')}
async function field(name,value){await evaluate(`(()=>{const input=document.querySelector('dialog [name="${name}"]');if(!input)throw Error('Missing ${name}');Object.getOwnPropertyDescriptor(input.tagName==='SELECT'?HTMLSelectElement.prototype:input.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event(input.tagName==='SELECT'?'change':'input',{bubbles:true}));})()`);await evaluate('new Promise(resolve=>requestAnimationFrame(resolve))')}
async function submit(){await evaluate("document.querySelector('dialog[open] form').requestSubmit()");await evaluate('new Promise(resolve=>requestAnimationFrame(resolve))')}
const output=join(tmpdir(),'mediclinic-doctor-checks'),assetReports=[]
await mkdir(output,{recursive:true})
async function screenshot(name){await until('[...document.images].every(image=>image.complete)');await evaluate('document.fonts.ready');const assets=await evaluate("[...document.images].filter(image=>image.getBoundingClientRect().width>0).map(image=>({name:image.src.split('/').pop(),loaded:image.complete&&image.naturalWidth>0,width:image.getBoundingClientRect().width,height:image.getBoundingClientRect().height,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,slot:image.parentElement.className}))");assert.ok(assets.every(asset=>asset.loaded),'Visible assets load');assert.ok(assets.filter(asset=>asset.name.endsWith('.svg')).every(asset=>Math.abs(asset.width-asset.naturalWidth)<1&&Math.abs(asset.height-asset.naturalHeight)<1),'SVG geometry matches export');assetReports.push({screen:name,assets});const capture=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});await writeFile(join(output,name+'.png'),Buffer.from(capture.data,'base64'))}
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1387,deviceScaleFactor:1,mobile:false})
try{
  await send('Page.navigate',{url:base+'/login'});await until("document.readyState==='complete'&&location.origin==="+JSON.stringify(base))
  await evaluate("localStorage.removeItem('clinic-directory-preview-v1:doctor-check');localStorage.removeItem('clinic-appointments-preview-v1')")
  await evaluate(`(async()=>{const auth=await import('/src/features/auth/utils/authSession.js'),{PERMISSIONS}=await import('/src/features/auth/constants/permissionCodes.js');auth.saveSession({mode:'preview',expiresAt:Date.now()+3600000,user:{id:'doctor-check-admin',clinicId:'doctor-check',name:'Doctor Check Admin',email:'doctor-check@example.test',role:'ClinicAdmin',permissions:Object.values(PERMISSIONS)}},false)})()`)
  await visit('/clinic/doctors');await until("document.querySelectorAll('.doctor-directory-table tbody tr').length===8")
  await screenshot('doctors-list')
  const checks=await evaluate(`(async()=>{
    const service=await import('/src/features/doctors/services/doctorsService.js'),data=await import('/src/features/doctors/constants/doctorScheduleData.js'),schema=await import('/src/features/doctors/schema/doctorSchema.js'),repo=await import('/src/shared/services/clinicDirectoryService.js'),auth=await import('/src/features/auth/utils/authSession.js');
    const check=(condition,message)=>{if(!condition)throw Error(message)},reject=async(fn,code)=>{try{await fn()}catch(error){check(!code||error.code===code,'Unexpected error '+error.code);return}throw Error('Expected rejection '+code)};
    const values={name:'Dr. Service Check',email:'doctor-service@example.test',phone:'',roleId:'doctor',branches:['Downtown','Riverside'],password:'DoctorCheck-2026',confirmPassword:'DoctorCheck-2026',specialtyId:'im',clinicalRank:'Specialist',academicTitle:'',licenseNumber:'CHECK-001',bio:''};
    const created=await service.createDoctorAccount({values}),id=created.result.id,doctor=created.result;
    check(created.directory.users.some(item=>item.id===doctor.userId),'Account and profile saved together');check(!JSON.stringify(created.directory).includes(values.password),'Raw passwords never persisted');
    await reject(()=>service.createDoctorAccount({values}),'duplicateEmail');check((await repo.getClinicDirectory()).doctors.length===9,'Failed account creation leaves no orphan');
    const branches=created.directory.branches,downtown=branches.find(item=>item.name==='Downtown'),riverside=branches.find(item=>item.name==='Riverside');
    const hours={branchId:downtown.id,days:['mon','wed'],from:'09:00',to:'17:00',active:true};
    await service.saveDoctorHours({doctorId:id,values:hours});await reject(()=>service.saveDoctorHours({doctorId:id,values:{...hours,days:['wed','thu'],from:'16:00',to:'18:00'}}),'hoursOverlap');
    check((await repo.getClinicDirectory()).doctors.find(item=>item.id===id).hours.length===2,'Multi-day overlap rolls back all days');
    await reject(()=>service.saveDoctorHours({doctorId:id,values:{...hours,branchId:riverside.id}}),'hoursOverlap');
    await reject(()=>service.saveDoctorHours({doctorId:id,values:{...hours,branchId:'missing'}}),'doctorBranch');
    await reject(()=>service.saveDoctorHours({doctorId:id,values:{...hours,to:'08:00'}}));
    const saved=(await repo.getClinicDirectory()).doctors.find(item=>item.id===id);check(data.scheduleHours(saved)===16,'Weekly hours calculated from ranges');
    const inputBranch={...downtown,hours:{wed:[{from:'08:00',to:'12:00',active:true},{from:'13:00',to:'18:00',active:true}]},exceptions:[{type:'closed',start:'2026-12-23T10:00',end:'2026-12-23T11:00'}]};
    const inputDoctor={...saved,exceptions:[{branchId:downtown.id,type:'leave',start:'2026-12-23T15:00',end:'2026-12-24T01:00'},{branchId:downtown.id,type:'extra',start:'2026-12-23T17:00',end:'2026-12-23T18:00'}]};
    const bookable=data.bookableRanges(created.directory,inputDoctor,inputBranch,'2026-12-23');check(JSON.stringify(bookable.normal)===JSON.stringify([[540,600],[660,720],[780,900]]),'Bookable time intersects split branch hours and subtracts closures and leave');check(bookable.extra.length===0,'Leave also removes extra availability');
    check(data.bookableRanges(created.directory,{...saved,isActive:false},inputBranch,'2026-12-23').normal.length===0,'Inactive doctor cannot be booked');
    check(!schema.doctorExceptionSchema(x=>x).safeParse({branchId:downtown.id,type:'leave',start:'2026-02-30T09:00',end:'2026-03-01T10:00',reason:''}).success,'Impossible dates rejected');
    const exception=(await service.saveDoctorException({doctorId:id,values:{branchId:downtown.id,type:'leave',start:'2099-01-01T09:00',end:'2099-01-01T11:00',reason:'Test leave'}})).result;
    const encounters=await import('/src/shared/services/encounterRepository.js');await encounters.mutateEncounterRecords('appointments.update',records=>{records.appointments.push({id:'doctor-conflict-check',patientId:records.patients[0].id,doctorId:id,branchId:downtown.id,date:'2099-01-01',time:'08:45',duration:30,status:'confirmed',history:[],messages:[]});return true});
    check(data.doctorExceptionConflicts(encounters.readEncounterRecords(),saved,exception,downtown).length===1,'Appointment spanning exception start is a conflict');
    await service.rescheduleDoctorConflicts({doctorId:id,exception,branch:downtown,appointmentIds:['doctor-conflict-check']});check(encounters.readEncounterRecords().appointments.find(item=>item.id==='doctor-conflict-check').status==='reschedule','Conflict marked without cancellation');
    await service.saveDoctorSetting({doctorId:id,kind:'visitOverrides',values:{visitType:'Examination',duration:30,followUpDays:7}});await service.saveDoctorSetting({doctorId:id,kind:'prices',values:{branchId:downtown.id,service:'Consultation',price:250}});
    await reject(()=>service.saveDoctorSetting({doctorId:id,kind:'prices',values:{branchId:downtown.id,service:'Consultation',price:300}}),'doctorSettingDuplicate');
    const session=auth.getSessionSnapshot();auth.saveSession({...session,user:{...session.user,permissions:['doctors.read']}},false);await reject(()=>service.saveDoctorHours({doctorId:id,values:hours}),'forbidden');auth.saveSession(session,false);
    window.doctorServiceId=id;return ['atomic account creation','password persistence','duplicate rollback','multi-day and cross-branch overlaps','branch validation','time validation','weekly totals','bookable time and closures','inactive doctor','date validation','conflict rescheduling','visit overrides and prices','permission enforcement'];
  })()`)
  console.log('Service checks:',checks.join(', '))
  await visit('/clinic/doctors/new');await until("!!document.querySelector('dialog[open] [name=name]')")
  await screenshot('add-doctor')
  await submit();await until("document.querySelectorAll('dialog [aria-invalid=true]').length>0")
  await field('name','Dr. UI Check');await field('email','doctor-ui@example.test');await field('password','DoctorUiCheck-2026');await field('confirmPassword','DoctorUiCheck-2026');await field('specialtyId','im');await click('.doctor-branch-checkboxes input:not(:disabled)');await submit()
  await until("location.pathname.endsWith('/hours')&&!document.querySelector('dialog[open]')")
  const profilePath=await evaluate("location.pathname.replace(/\\/hours$/,'')")
  await click('.doctor-hours-actions button');await until("!!document.querySelector('dialog[open] [name=from]')");await submit();await until("!document.querySelector('dialog[open]')&&document.querySelectorAll('.doctor-range-pill').length===1")
  await screenshot('weekly-hours')
  await click('.doctor-range-pill button:first-of-type');await field('to','18:00');await submit();await until("!document.querySelector('dialog[open]')&&document.querySelector('.doctor-range-pill').textContent.includes('18:00')")
  await visit(profilePath+'/bookable');await until("document.querySelectorAll('.doctor-bookable-days article').length===7");await screenshot('bookable-time')
  await visit(profilePath+'/exceptions');await until("!!document.querySelector('.doctor-section-header>.clinic-button')");await click('.doctor-section-header>.clinic-button');await field('start','2099-01-01T09:00');await field('end','2099-01-01T10:00');await field('reason','Annual leave');await submit();await until("!document.querySelector('dialog[open]')&&document.querySelectorAll('.doctor-blue-table tbody tr').length===1");await screenshot('exceptions')
  await visit(profilePath);await until("document.querySelectorAll('.doctor-record-card').length===2")
  await click('.doctor-record-card header button');await until("!!document.querySelector('dialog[open] [name=degree]')");await field('degree','MD');await field('universityName','Cairo University');await submit();await until("!document.querySelector('dialog[open]')&&!!document.querySelector('.doctor-record-card tbody tr')")
  await click('.doctor-related button:first-child');await until("!!document.querySelector('dialog[open]')");await click('dialog .directory-dialog-body>.clinic-button');await field('duration','30');await submit();await until("!!document.querySelector('dialog .doctor-blue-table tbody tr')");await click('dialog header button')
  await visit('/clinic/doctors/layla-haddad');await until("document.querySelectorAll('.doctor-record-card tbody tr').length===6");await screenshot('profile-en')
  await click('.clinic-language-toggle');await until("document.documentElement.dir==='rtl'");await screenshot('profile-ar')
  await visit(profilePath+'/history');await until("document.querySelectorAll('.doctor-history li').length>=5");await evaluate("import('/src/localization/i18n.js').then(module=>module.default.changeLanguage('ar'))");await screenshot('history-ar')
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});await visit(profilePath);await until("!!document.querySelector('.doctor-profile-columns')");await evaluate("import('/src/localization/i18n.js').then(module=>module.default.changeLanguage('ar'))");await evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');assert.equal(await evaluate('document.documentElement.scrollWidth<=window.innerWidth'),true,'Mobile page has no horizontal overflow');await screenshot('profile-mobile-ar')
  await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1080,deviceScaleFactor:1,mobile:false})
  await visit(profilePath+'/hours');await until("!!document.querySelector('.doctor-range-pill')");await click('.doctor-range-pill button:last-of-type');await until("!!document.querySelector('dialog[open]')");await submit();await until("!document.querySelector('dialog[open]')&&!document.querySelector('.doctor-range-pill')")
  await visit(profilePath+'/exceptions');await until("!!document.querySelector('.doctor-blue-table tbody tr')");await click('.doctor-blue-table tbody button[aria-label="Delete this exception?"]');await until("!!document.querySelector('dialog[open]')");await submit();await until("!document.querySelector('dialog[open]')&&!document.querySelector('.doctor-blue-table tbody tr')")
  await visit(profilePath);await until("!!document.querySelector('.doctor-record-card tbody tr')");await click('.doctor-record-card tbody button[aria-label=Delete]');await until("!!document.querySelector('dialog[open]')");await submit();await until("!document.querySelector('dialog[open]')&&!document.querySelector('.doctor-record-card tbody tr')")
  await click('.doctor-hero-actions>.clinic-button:last-child');await until("!!document.querySelector('dialog[open]')");await submit();await until("!document.querySelector('dialog[open]')&&!!document.querySelector('.directory-inactive-alert')")
  await click('.doctor-hero-actions>.clinic-button:last-child');await until("!!document.querySelector('dialog[open]')");await submit();await until("!document.querySelector('dialog[open]')&&!document.querySelector('.directory-inactive-alert')")
  await evaluate("import('/src/features/auth/utils/authSession.js').then(auth=>{const session=auth.getSessionSnapshot();auth.saveSession({...session,user:{...session.user,permissions:['doctors.read','appointments.read']}},false)})")
  await visit(profilePath);await until("document.querySelectorAll('.doctor-record-card').length===2");assert.equal(await evaluate("document.querySelectorAll('.doctor-record-card button,.doctor-hero-actions>.clinic-button').length"),0,'View-only user has no editing controls')
  assert.deepEqual(errors,[],'No browser runtime errors')
  await writeFile(join(output,'assets.json'),JSON.stringify(assetReports,null,2))
  console.log('UI checks: account validation and creation, hours add/edit/delete, seven-day availability, leave save/delete, education save/delete, visit override save, deactivate/reactivate, persistence, history, English/Arabic, mobile, view-only controls; all passed.')
  console.log('Screenshots:',output)
}finally{socket.close()}
