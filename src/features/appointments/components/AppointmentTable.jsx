import { Link } from 'react-router-dom'
import ClinicAvatar from '../../../shared/components/ClinicAvatar'
import ClinicButton from '../../../shared/components/ClinicButton'
import { dateLabel, doctors, endTime, initials } from '../constants/appointments'
import AppointmentIcon from './AppointmentIcon'
import StatusBadge from './StatusBadge'
import AppointmentInsuranceBadge from './AppointmentInsuranceBadge'
import {insuranceDetails} from '../constants/bookingOptions'

export default function AppointmentTable({ rows, patients, total, page, onPageChange, sort, onSort, arabic }) {
  const pages = Math.max(1, Math.ceil(total / 8))
  return <section className="appointment-table-panel"><div className="appointment-table-scroll"><table className="appointment-table"><thead><tr><th scope="col" aria-sort={sort === 'asc' ? 'ascending' : sort === 'desc' ? 'descending' : 'none'}><button type="button" onClick={onSort}>{arabic ? 'الموعد' : 'When'}<AppointmentIcon name="sort" className={sort === 'desc' ? 'is-reversed' : ''} /></button></th>{(arabic ? ['المريض','الطبيب','نوع الزيارة','الحالة','الإجراءات'] : ['Patient','Doctor','Visit type','Status','Actions']).map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead><tbody>{rows.map(item => {
    const patient = patients.find(patient => patient.id === item.patientId)
    const insurance=insuranceDetails(item)
    const doctor = doctors.find(doctor => doctor.id === item.doctorId)
    return <tr key={item.id} className={item.visit === 'In progress' ? 'appointment-row-current' : ''}><td><strong>{dateLabel(item.date,arabic)}</strong><small>{item.time}–{endTime(item)}</small></td><td><div className="appointment-patient-cell"><ClinicAvatar size="small" initials={initials(patient.name)} /><div><Link to={`/clinic/appointments/${item.id}`}>{patient.name}</Link><small>{patient.mrn}</small></div></div></td><td>{doctor.name}<small>{doctor.branch}</small></td><td>{item.visitType}<small>{item.source} · {insurance.insured?(arabic?'تأمين':'Insurance'):item.payer}{insurance.insured ? <> · {insurance.company} <AppointmentInsuranceBadge approval={insurance.approval} arabic={arabic}/></> : ''}</small></td><td><StatusBadge status={item.status} arabic={arabic} />{item.visit && <small>{arabic ? 'الزيارة: ' : 'Visit: '}{item.visit}</small>}</td><td><Link className="clinic-button" to={`/clinic/appointments/${item.id}`}>{arabic ? 'فتح' : 'Open'}</Link></td></tr>
  })}</tbody></table></div>
    <footer className="appointment-pagination"><span>{arabic ? `عرض ${(page - 1) * 8 + 1}–${Math.min(page * 8,total)} من ${total}` : `Showing ${(page - 1) * 8 + 1}–${Math.min(page * 8,total)} of ${total}`}</span><nav aria-label={arabic ? 'صفحات المواعيد' : 'Appointment pages'}><ClinicButton className="appointment-chevron previous" aria-label="Previous page" disabled={page === 1} onClick={() => onPageChange(page - 1)}><AppointmentIcon name="chevron" /></ClinicButton>{Array.from({length: pages},(_,index) => <ClinicButton key={index} variant={page === index + 1 ? 'primary' : 'ghost'} aria-label={`Page ${index+1}`} aria-current={page === index + 1 ? 'page' : undefined} onClick={() => onPageChange(index + 1)}>{index + 1}</ClinicButton>)}<ClinicButton className="appointment-chevron" aria-label="Next page" disabled={page === pages} onClick={() => onPageChange(page + 1)}><AppointmentIcon name="chevron" /></ClinicButton></nav></footer>
  </section>
}
