import { useEffect, useRef } from 'react'
import ClinicButton from './ClinicButton'

export default function ClinicDialog({ title, children, onClose, closeLabel = 'Close' }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => { if (dialog.open) dialog.close() }
  }, [])
  return <dialog ref={ref} className="clinic-dialog" aria-labelledby="clinic-dialog-title" onCancel={event => { event.preventDefault(); onClose() }}>
    <h2 id="clinic-dialog-title">{title}</h2>
    <div>{children}</div>
    <footer><ClinicButton onClick={onClose}>{closeLabel}</ClinicButton></footer>
  </dialog>
}
