import { useEffect, useState } from 'react'
import { AppointmentsContext } from './AppointmentsContext'
import { initialAppointments, patients as initialPatients } from '../constants/appointments'

const storageKey = 'clinic-appointments-preview-v1'
function readRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (Array.isArray(saved?.appointments) && Array.isArray(saved?.patients) && saved.appointments.every(item => item.id && item.date && item.status && Array.isArray(item.history) && Array.isArray(item.messages))) return saved
  } catch { /* Use the reference data when storage is unavailable or outdated. */ }
  return { appointments: initialAppointments, patients: initialPatients }
}
export default function AppointmentsProvider({ children }) {
  const [records, setRecords] = useState(readRecords)
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(records)) } catch { /* The current session still works without storage. */ } }, [records])
  function updateAppointment(id, updates) { setRecords(current => ({ ...current, appointments: current.appointments.map(item => item.id === id ? { ...item, ...updates } : item) })) }
  function bookAppointment(appointment, newPatient) {
    setRecords(current => ({ appointments: [...current.appointments, appointment], patients: newPatient ? [...current.patients, newPatient] : current.patients }))
  }
  return <AppointmentsContext.Provider value={{ ...records, updateAppointment, bookAppointment }}>{children}</AppointmentsContext.Provider>
}
