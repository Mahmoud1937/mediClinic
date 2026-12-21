import {useState} from 'react'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import ClinicButton from '../../../shared/components/ClinicButton'
import {impactRows,doctorName,formatShort} from '../constants/branchesData'

// Shared "who is affected" summary for deactivating a branch and for exception conflicts.
export default function ImpactTable({appointments,patients,arabic,t}){
  const [expanded,setExpanded]=useState(false),rows=impactRows(appointments)
  const patientName=id=>patients.find(patient=>patient.id===id)?.name??id
  return <>
    <div className="branch-impact"><table className="directory-table"><thead><tr>{['doctor','appointmentsCol','earliest','latest'].map(key=><th key={key} scope="col">{t(key)}</th>)}</tr></thead>
      <tbody>{rows.map(row=><tr key={row.doctorId}><td>{doctorName(row.doctorId)}</td><td className="branch-num">{row.count}</td><td>{formatShort(row.earliest.date,row.earliest.time,arabic)}</td><td>{formatShort(row.latest.date,row.latest.time,arabic)}</td></tr>)}</tbody></table></div>
    {expanded&&<ul className="branch-impact-list">{appointments.map(item=><li key={item.id}><strong>{patientName(item.patientId)}</strong><span>{doctorName(item.doctorId)} · {formatShort(item.date,item.time,arabic)}</span></li>)}</ul>}
    <ClinicButton className="branch-show-all" onClick={()=>setExpanded(value=>!value)} aria-expanded={expanded}><DirectoryIcon name="down"/>{expanded?t('showLess'):t('showAll',{n:appointments.length})}</ClinicButton>
  </>
}
