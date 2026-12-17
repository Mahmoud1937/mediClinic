import getErrorMessage from '../../../shared/utils/getErrorMessage'
import { useEffect, useId, useRef } from 'react'
import ClinicButton from '../../../shared/components/ClinicButton'
import useClinicProfileForm from '../hooks/useClinicProfileForm'
import ClinicProfileField from './ClinicProfileField'
import ClinicProfileLogoUpload from './ClinicProfileLogoUpload'
import ClinicProfileIcon from './ClinicProfileIcon'
import ClinicProfileStatusField from './ClinicProfileStatusField'

export default function EditClinicProfileDialog({ profile, copy, onClose, onSuccess, showErrors = false }) {
  const dialog = useRef(null)
  const titleId = useId()
  const { form, logo, logoError, readingLogo, chooseLogo, removeLogo, submit, mutation } = useClinicProfileForm({ profile, copy, onSuccess, showErrors })
  const { register, formState: { errors } } = form
  const errorCount = Object.keys(errors).length + Number(!!logoError)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => { if (element.open) element.close() }
  }, [])
  const close = () => { if (!mutation.isPending) onClose() }
  return <dialog ref={dialog} className="cp-dialog" aria-labelledby={titleId} onCancel={event => { event.preventDefault(); close() }}>
    <form onSubmit={submit} noValidate aria-busy={mutation.isPending}>
      <header><h2 id={titleId}>{copy.editTitle}</h2><button type="button" className="cp-close" aria-label={copy.close} disabled={mutation.isPending} onClick={close}><ClinicProfileIcon name="close" /></button></header>
      <div className="cp-dialog-body">
        {!!errorCount && <div className="cp-form-alert" role="alert"><ClinicProfileIcon name="critical" /><div><strong>{copy.checkFields}</strong><p>{errorCount} {errorCount === 1 ? copy.fieldAttention : copy.fieldsAttention}</p></div></div>}
        <div className="cp-form-grid">
          <ClinicProfileField label={copy.name} registration={register('name')} error={errors.name?.message} autoComplete="organization" disabled={mutation.isPending} />
          <ClinicProfileStatusField control={form.control} copy={copy} error={errors.status?.message} disabled={mutation.isPending} />
          <ClinicProfileField label={copy.phone} registration={register('phone')} error={errors.phone?.message} type="tel" autoComplete="tel" dir="ltr" disabled={mutation.isPending} />
          <ClinicProfileLogoUpload logo={logo} error={logoError} copy={copy} onChoose={chooseLogo} onRemove={removeLogo} disabled={mutation.isPending} />
        </div>
        {mutation.isError && <p className="cp-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
      </div>
      <footer><ClinicButton size="medium" onClick={close} disabled={mutation.isPending}>{copy.cancel}</ClinicButton>
        <ClinicButton size="medium" variant="primary" type="submit" disabled={mutation.isPending || readingLogo}>{mutation.isPending ? copy.saving : copy.save}</ClinicButton></footer>
    </form>
  </dialog>
}
