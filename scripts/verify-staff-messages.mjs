// Desktop checks on an isolated Chrome profile and the Vite dev server. No external delivery.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const base=process.env.CLINIC_BASE_URL??'http://127.0.0.1:5174'
const tabs=await fetch(`${process.env.CHROME_DEBUG_URL??'http://127.0.0.1:9226'}/json/list`).then(response=>response.json())
const socket=new WebSocket(tabs.find(tab=>tab.type==='page').webSocketDebuggerUrl)
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}))
const pending=new Map(),errors=[],assets=[]
let sequence=0
socket.addEventListener('message',event=>{const result=JSON.parse(event.data);if(result.method==='Runtime.exceptionThrown')errors.push(result.params.exceptionDetails.exception?.description??result.params.exceptionDetails.text);const request=pending.get(result.id);if(request){pending.delete(result.id);clearTimeout(request.timer);if(result.error)request.reject(result.error);else request.resolve(result.result)}})
function send(method,params={}){return new Promise((resolve,reject)=>{const id=++sequence,timer=setTimeout(()=>reject(Error('CDP timeout: '+method)),20000);pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}))})}
async function evaluate(expression){const result=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description??result.exceptionDetails.text);return result.result.value}
async function until(expression){for(let attempt=0;attempt<100;attempt++){if(await evaluate(expression))return;await new Promise(resolve=>setTimeout(resolve,100))}throw Error('Timed out: '+expression)}
async function visit(){await send('Page.navigate',{url:base+'/clinic/messages'});await until("location.pathname==='/clinic/messages'&&document.readyState==='complete'&&!!document.querySelector('.message-recipient-tabs')")}
async function click(selector){await evaluate(`(()=>{const target=document.querySelector(${JSON.stringify(selector)});if(!target)throw Error(${JSON.stringify('Missing '+selector)});target.click()})()`);await evaluate('new Promise(resolve=>requestAnimationFrame(resolve))')}
async function field(selector,value){await evaluate(`(()=>{const input=document.querySelector(${JSON.stringify(selector)});if(!input)throw Error('Missing field');Object.getOwnPropertyDescriptor(input.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:input.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event(input.tagName==='SELECT'?'change':'input',{bubbles:true}));})()`);await evaluate('new Promise(resolve=>requestAnimationFrame(resolve))')}
async function submit(){await evaluate("document.querySelector('dialog[open] form').requestSubmit()");await evaluate('new Promise(resolve=>requestAnimationFrame(resolve))')}
const output=join(tmpdir(),'mediclinic-staff-message-checks');await mkdir(output,{recursive:true})
async function screenshot(name){await until('[...document.images].every(image=>image.complete)');await evaluate('document.fonts.ready');const report=await evaluate("[...document.images].filter(image=>image.getBoundingClientRect().width>0).map(image=>({loaded:image.complete&&image.naturalWidth>0,width:image.getBoundingClientRect().width,height:image.getBoundingClientRect().height,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,slot:image.parentElement.className}))");assert.ok(report.every(asset=>asset.loaded),'Every visible asset loads');assert.ok(report.filter(asset=>asset.slot==='directory-icon').every(asset=>Math.abs(asset.width-asset.naturalWidth)<1&&Math.abs(asset.height-asset.naturalHeight)<1),'Icons retain their exported dimensions');assets.push({name,report});const capture=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});await writeFile(join(output,name+'.png'),Buffer.from(capture.data,'base64'))}
try{
  await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1080,deviceScaleFactor:1,mobile:false})
  await send('Page.navigate',{url:base+'/login'});await until("document.readyState==='complete'&&location.origin==="+JSON.stringify(base))
  await evaluate(`(async()=>{localStorage.removeItem('clinic-appointments-preview-v1');localStorage.removeItem('clinic-directory-preview-v1:staff-message-check');const auth=await import('/src/features/auth/utils/authSession.js'),{PERMISSIONS}=await import('/src/features/auth/constants/permissionCodes.js');auth.saveSession({mode:'preview',expiresAt:Date.now()+3600000,user:{id:'staff-message-check-admin',clinicId:'staff-message-check',name:'Clinic Admin',role:'ClinicAdmin',email:'staff-message-check@example.test',permissions:Object.values(PERMISSIONS)}},false)})()`)
  const checks=await evaluate(`(async()=>{
    const messages=await import('/src/features/messages/services/messagesService.js'),directory=await import('/src/shared/services/clinicDirectoryService.js'),encounters=await import('/src/shared/services/encounterRepository.js'),auth=await import('/src/features/auth/utils/authSession.js');
    const check=(value,text)=>{if(!value)throw Error(text)},reject=async(fn,code)=>{try{await fn()}catch(error){check(error.code===code,'Unexpected '+error.code);return}throw Error('Expected '+code)};
    const staff=await messages.getMessageStaffRecipients(),doctor=staff.find(item=>item.id==='user-mona-farouk');check(!!doctor,'Doctor available');check(staff.every(item=>!('passwordVerifier' in item)&&!('history' in item)),'Recipient lookup exposes only contact fields');check(!staff.some(item=>item.id==='user-omar-saleh'||item.id==='user-sara-nabil'),'Inactive accounts and roles excluded');
    const initial=encounters.readEncounterRecords(),before=JSON.stringify({appointments:initial.appointments,patients:initial.patients});
    const email=await messages.sendMessage({recipientType:'staff',staffId:doctor.id,channel:'Email',text:'Your first appointment tomorrow is at 09:00 at Northgate.',recipient:'someone-else@example.test'});
    check(email.result.staffId===doctor.id&&email.result.recipient===doctor.email,'Only selected doctor and server-resolved address used');check(email.result.status==='Sent'&&email.result.deliveryMode==='preview','Send now uses the local delivery simulation');
    const after=encounters.readEncounterRecords();check(after.staffMessages.length===1,'Exactly one staff message created');check(before===JSON.stringify({appointments:after.appointments,patients:after.patients}),'Patient and appointment messages are untouched');
    await reject(()=>messages.sendMessage({recipientType:'staff',staffId:doctor.id,channel:'WhatsApp',text:'Test'}),'messageAddress');
    await reject(()=>messages.sendMessage({recipientType:'staff',staffId:'missing',channel:'Email',text:'Test'}),'messageStaff');
    await reject(()=>messages.sendMessage({recipientType:'staff',staffId:doctor.id,patientId:initial.patients[0].id,channel:'Email',text:'Test'}),'messageRecipient');
    await reject(()=>messages.sendMessage({recipientType:'staff',staffId:doctor.id,channel:'Email',text:' '}),'message');
    await reject(()=>messages.sendMessage({recipientType:'staff',staffId:doctor.id,channel:'Email',text:'x'.repeat(501)}),'message');
    await directory.updateClinicDirectory('users.update',data=>{data.users.find(item=>item.id===doctor.id).isActive=false;return true});
    await reject(()=>messages.sendMessage({recipientType:'staff',staffId:doctor.id,channel:'Email',text:'Test'}),'messageStaff');
    await directory.updateClinicDirectory('users.update',data=>{const user=data.users.find(item=>item.id===doctor.id);user.isActive=true;user.phone='+20 100 555 0123';return true});
    await messages.sendMessage({recipientType:'staff',staffId:doctor.id,channel:'WhatsApp',text:'WhatsApp check'});await messages.sendMessage({recipientType:'staff',staffId:doctor.id,channel:'SMS',text:'SMS check'});
    await directory.updateClinicDirectory('users.update',data=>{data.users.find(item=>item.id===doctor.id).phone='';return true});
    const session=auth.getSessionSnapshot();auth.saveSession({...session,user:{...session.user,permissions:['messages.send','doctors.read']}},false);check((await messages.getMessageStaffRecipients()).every(item=>item.role==='Doctor'),'Doctor directory permission exposes doctors only');
    auth.saveSession({...session,user:{...session.user,permissions:['messages.send']}},false);await reject(()=>messages.getMessageStaffRecipients(),'forbidden');
    auth.saveSession({...session,user:{...session.user,permissions:['users.view']}},false);await reject(()=>messages.sendMessage({recipientType:'staff',staffId:doctor.id,channel:'Email',text:'Test'}),'forbidden');
    auth.saveSession({...session,user:{...session.user,clinicId:'another-clinic'}},false);check(messages.flattenMessages(encounters.readEncounterRecords()).every(item=>item.recipientType!=='staff'),'Other clinics cannot see these staff messages');auth.saveSession(session,false);
    window.patientMessageSnapshot=before;return ['single recipient','contact resolution','patient data preservation','Email/WhatsApp/SMS','inactive recipient validation','500 character limit','permission checks','clinic isolation','legacy record compatibility'];
  })()`)
  console.log('Service checks passed:',checks.join(', '))
  await visit();await screenshot('messages-all')
  const before=await evaluate("Number(document.querySelector('.message-recipient-tabs button:last-child span').textContent)")
  const patientBefore=await evaluate("JSON.stringify((()=>{const records=JSON.parse(localStorage.getItem('clinic-appointments-preview-v1'));return {appointments:records.appointments,patients:records.patients}})())")
  await click('.directory-actions button:not(.clinic-button-primary)');await until("!!document.querySelector('dialog.directory-sheet[open]')");await screenshot('patient-sheet')
  await click('.message-recipient-switch button:last-child');await until("!!document.querySelector('.message-compose[data-recipient-type=staff]')");await screenshot('staff-sheet-empty')
  const geometry=await evaluate("(()=>{const sheet=document.querySelector('dialog'),box=sheet.getBoundingClientRect();return {x:box.x,y:box.y,width:box.width,height:box.height}})()");assert.deepEqual(geometry,{x:880,y:0,width:560,height:1080},'Desktop sheet matches Figma geometry')
  await submit();await until("document.querySelector('[role=alert]')?.textContent.includes('Choose a doctor')")
  await field('dialog [name=recipientSearch]','Mona');await until("document.querySelectorAll('.message-recipient-options [role=option]').length===1");await click('.message-recipient-options [role=option]');assert.equal(await evaluate("document.querySelector('dialog select[name=channel]').value"),'Email','Doctor without a phone defaults to Email')
  await field('dialog textarea','Your first appointment tomorrow is at 09:00 at Northgate.');await screenshot('staff-sheet-filled');await submit();await until("!document.querySelector('dialog[open]')&&Number(document.querySelector('.message-recipient-tabs button:last-child span').textContent)==="+(before+1))
  assert.equal(await evaluate("JSON.stringify((()=>{const records=JSON.parse(localStorage.getItem('clinic-appointments-preview-v1'));return {appointments:records.appointments,patients:records.patients}})())"),patientBefore,'Sending to the selected doctor leaves patient and appointment messages untouched')
  await click('.message-recipient-tabs button:last-child');await until("document.querySelectorAll('.message-table tbody tr').length==="+(before+1));await screenshot('staff-list')
  assert.equal(await evaluate("[...document.querySelectorAll('.message-table tbody tr')].every(row=>row.dataset.recipientType==='staff')"),true)
  await click('.message-table tbody tr:first-child td:last-child button');await until("!!document.querySelector('dialog .message-details')");assert.ok(await evaluate("document.querySelector('dialog .message-details').textContent.includes('Dr. Mona Farouk')"));await screenshot('staff-message-details');await click('dialog header button')
  await visit();await click('.message-recipient-tabs button:last-child');await until("document.querySelectorAll('.message-table tbody tr').length==="+(before+1))
  await click('.directory-actions button:not(.clinic-button-primary)');await until("document.querySelector('.message-compose').dataset.recipientType==='staff'")
  await field('dialog [name=recipientSearch]','Mona');await until("!!document.querySelector('.message-recipient-options [role=option]')");await click('.message-recipient-options [role=option]');await click('.message-recipient-switch button:first-child');assert.equal(await evaluate("document.querySelector('dialog [name=recipientSearch]').value"),'','Changing recipient type clears the selected doctor');await click('dialog header button')
  await click('.message-recipient-tabs button:nth-child(2)');assert.equal(await evaluate("document.querySelectorAll('.message-table tbody tr[data-recipient-type=staff]').length"),0)
  assert.deepEqual(errors,[],'No browser exceptions');await writeFile(join(output,'assets.json'),JSON.stringify(assets,null,2))
  console.log('UI checks passed: desktop side sheet, validation, doctor search, Email default, one-recipient send, staff listing/details, persistence, patient/staff separation, recipient reset and SVG geometry.')
  console.log('Screenshots:',output)
}finally{socket.close()}
