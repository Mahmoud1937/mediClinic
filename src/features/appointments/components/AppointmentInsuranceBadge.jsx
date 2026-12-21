export default function AppointmentInsuranceBadge({approval,arabic,prefix=false}) {
  const label=arabic?{Pending:'قيد الانتظار',Approved:'مقبول',Rejected:'مرفوض'}[approval]:approval
  return <span className={`appointment-insurance-badge ${(approval??'Pending').toLowerCase()}`}>{prefix&&(arabic?'التأمين: ':'Insurance ')}{label}</span>
}
