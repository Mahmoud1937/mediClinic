import '../styles/doctors.css'

export default function DoctorSkeleton({t}){
  return <section className="directory-card doctor-skeleton" role="status" aria-label={t('loading')}><span className="doctor-skeleton-title"/><span className="doctor-skeleton-field"/>{[0,1,2,3,4].map(row=><div key={row}>{[0,1,2,3,4].map(cell=><span key={cell}/>)}</div>)}</section>
}
