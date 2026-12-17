import AppointmentIcon from './AppointmentIcon'
export default function AppointmentAlert({ title, children, tone = 'info', onClick, icon }) {
  return <div className={`appointment-alert appointment-alert-${tone}`}><AppointmentIcon name={icon ?? (tone === 'warn' ? 'warning' : 'infoAlert')} /><div>{onClick ? <button type="button" onClick={onClick}>{title}</button> : <strong>{title}</strong>}<p>{children}</p></div></div>
}
