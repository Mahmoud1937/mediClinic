import { useEffect, useId, useRef } from 'react'
import ClinicButton from '../../../shared/components/ClinicButton'
import AppointmentIcon from './AppointmentIcon'

export default function AppointmentModal({ title, subtitle, children, onClose, onSubmit, actionLabel, actionDisabled = false, danger = false, drawer = false, arabic = false, error, busy = false }) {
  const ref = useRef(null)
  const titleId = useId()
  useEffect(() => { const dialog = ref.current; dialog.showModal(); return () => { if (dialog.open) dialog.close() } }, [])
  return <dialog ref={ref} className={`appointment-modal${drawer ? ' appointment-drawer' : ''}`} aria-labelledby={titleId} onCancel={event => { event.preventDefault(); if (!busy) onClose() }}>
    <form onSubmit={onSubmit} noValidate aria-busy={busy}><header><div><h2 id={titleId}>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><button className="clinic-icon-button" type="button" onClick={onClose} disabled={busy} aria-label={arabic ? 'إغلاق' : 'Close dialog'}><AppointmentIcon name="close" /></button></header>
      <div className="appointment-modal-body">{children}{error && <p className="appointment-form-error" role="alert">{error}</p>}</div>
      <footer><ClinicButton onClick={onClose} disabled={busy}>{arabic ? 'إلغاء' : 'Cancel'}</ClinicButton><ClinicButton variant={danger ? 'danger' : 'primary'} type="submit" disabled={actionDisabled || busy}>{actionLabel}</ClinicButton></footer>
    </form>
  </dialog>
}
