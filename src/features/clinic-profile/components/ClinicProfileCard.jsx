import ClinicProfileIcon from './ClinicProfileIcon'

export default function ClinicProfileCard({ title, description, icon, children, className = '' }) {
  return <section className={`cp-card ${className}`}>
    <header className="cp-card-header"><span className="cp-icon-tile"><ClinicProfileIcon name={icon} /></span>
      <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
    </header>
    {children}
  </section>
}
