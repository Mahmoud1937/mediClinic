import { appointmentAssets } from '../constants/appointmentAssets'
export default function AppointmentIcon({ name, className = '' }) { return <img className={`appointment-icon ${className}`} src={appointmentAssets[name]} alt="" aria-hidden="true" /> }
