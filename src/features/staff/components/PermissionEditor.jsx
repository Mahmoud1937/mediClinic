import {permissionColumns,permissionModules} from '../constants/permissionCatalog'
const labels={view:'View',update:'Edit',manage_hours:'Manage working hours',manage_contacts:'Manage contacts',check_in:'Check in',insurance_coverage:'Set insurance coverage',manage_schedule:'Manage schedule',assign_branches:'Assign branches'}
const arabicLabels={view:'عرض',update:'تعديل',create:'إنشاء',manage:'إدارة',write:'كتابة',start:'بدء',complete:'إكمال',archive:'أرشفة',approve:'تأكيد',reschedule:'إعادة جدولة',cancel:'إلغاء',check_in:'تسجيل حضور',upload:'رفع',deactivate:'تعطيل',manage_hours:'إدارة ساعات العمل',manage_contacts:'إدارة جهات الاتصال',insurance_coverage:'تعيين التغطية التأمينية',manage_schedule:'إدارة الجدول',assign_branches:'تعيين الفروع'}
export default function PermissionEditor({values,onChange,disabled,arabic,t}){
  function toggle(code,checked){onChange(checked?[...new Set([...values,code])]:values.filter(value=>value!==code))}
  return <div className="staff-permission-columns">{permissionColumns.map((column,index)=><div className="staff-permission-column" key={index}>{column.map(id=>{
    const module=permissionModules.find(module=>module.id===id),selected=module.permissions.filter(code=>values.includes(code)).length,all=selected===module.permissions.length
    return <fieldset className="staff-module" key={id} disabled={disabled}><legend className="sr-only">{id}</legend><div className="staff-module-title"><strong>{id.replaceAll('_',' ').replace(/^./,letter=>letter.toUpperCase())}</strong><small>{selected}/{module.permissions.length}</small></div>
      <button type="button" className="staff-module-all" disabled={disabled} onClick={()=>onChange(all?values.filter(code=>!module.permissions.includes(code)):[...new Set([...values,...module.permissions])])}>{t(all?'clearAll':'selectAll')}</button>
      {module.permissions.map(code=>{const action=code.split('.')[1];return <label key={code} className="staff-permission-checkbox"><span><input type="checkbox" checked={values.includes(code)} onChange={event=>toggle(code,event.target.checked)}/>{arabic?arabicLabels[action]??action:labels[action]??action.replaceAll('_',' ').replace(/^./,letter=>letter.toUpperCase())}</span><code>{code}</code></label>})}
    </fieldset>
  })}</div>)}</div>
}
