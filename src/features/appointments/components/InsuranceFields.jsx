import {Controller} from 'react-hook-form'
import AppointmentFormField from './AppointmentFormField'
import AppointmentAlert from './AppointmentAlert'
import {insuranceCompanies,insuranceStatuses} from '../constants/bookingOptions'

export default function InsuranceFields({form,approval,arabic,onSelfPay,company=true}) {
  const t=(en,ar)=>arabic?ar:en
  return <>
    <div className="appointment-form-grid appointment-insurance-fields">
      {company&&<AppointmentFormField control={form.control} name="insuranceCompany" label={t('Insurance company','شركة التأمين')} options={[{value:'',label:t('Select…','اختر…')},...insuranceCompanies]} required/>}
      <Controller control={form.control} name="insuranceApproval" render={({field})=><fieldset className="appointment-insurance-status"><legend>{t('Insurance approval','موافقة التأمين')}</legend><div>{insuranceStatuses.map(status=><label key={status} className={`appointment-approval-option ${status.toLowerCase()}${field.value===status?' is-selected':''}`}><input type="radio" name={field.name} value={status} checked={field.value===status} onChange={()=>field.onChange(status)} onBlur={field.onBlur}/>{t(status,{Pending:'قيد الانتظار',Approved:'مقبول',Rejected:'مرفوض'}[status])}</label>)}</div><small>{t('Separate from the appointment status.','مستقلة عن حالة الموعد.')}</small></fieldset>}/>
    </div>
    {approval==='Rejected'&&onSelfPay&&<div className="appointment-insurance-rejected"><AppointmentAlert tone="critical" title={t('Insurance rejected this booking.','رفض التأمين هذا الحجز.')}>{t('Insurance won’t cover this visit. Switch to self-pay, or choose another insurer.','التأمين لن يغطي الزيارة. حوّل للدفع الذاتي أو اختر شركة أخرى.')}</AppointmentAlert><button type="button" className="clinic-button" onClick={onSelfPay}>{t('Switch to self-pay','التحويل للدفع الذاتي')}</button></div>}
  </>
}
