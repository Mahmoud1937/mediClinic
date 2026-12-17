import AppointmentIcon from './AppointmentIcon'
export default function AppointmentCard({title,description,icon,action,children,className=''}) {
  return <section className={`appointment-card ${className}`}><header><span className="appointment-card-icon"><AppointmentIcon name={icon}/></span><div><h2>{title}</h2>{description&&<p>{description}</p>}</div>{action}</header>{children}</section>
}
