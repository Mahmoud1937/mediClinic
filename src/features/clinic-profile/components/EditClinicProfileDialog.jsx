import getErrorMessage from '../../../shared/utils/getErrorMessage'
import { useEffect, useId, useRef } from 'react'
import ClinicButton from '../../../shared/components/ClinicButton'
import useClinicProfileForm from '../hooks/useClinicProfileForm'
import ClinicProfileField from './ClinicProfileField'
import ClinicProfileLogoUpload from './ClinicProfileLogoUpload'
import ClinicProfileIcon from './ClinicProfileIcon'
import ClinicProfileStatusField from './ClinicProfileStatusField'

export default function EditClinicProfileDialog({ profile, copy, onClose, onSuccess, showErrors = false,setup=false }) {
  const dialog = useRef(null)
  const titleId = useId()
  const { form, logo, logoError, readingLogo, chooseLogo, removeLogo, submit, mutation } = useClinicProfileForm({ profile, copy, onSuccess, showErrors,setup })
  const { register, formState: { errors } } = form
  const errorCount = Object.keys(errors).length + Number(!!logoError)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => { if (element.open) element.close() }
  }, [])
  const close = () => { if (!mutation.isPending) onClose() }
  return <dialog ref={dialog} className={`cp-dialog${setup?' cp-setup-sheet':''}`} aria-labelledby={titleId} onCancel={event => { event.preventDefault(); close() }}>
    <form onSubmit={submit} noValidate aria-busy={mutation.isPending}>
      <header><h2 id={titleId}>{setup?(copy.setUpTitle??'Set up clinic profile'):copy.editTitle}</h2><button type="button" className="cp-close" aria-label={copy.close} disabled={mutation.isPending} onClick={close}><ClinicProfileIcon name="close" /></button></header>
      <div className="cp-dialog-body">
        {!!errorCount && <div className="cp-form-alert" role="alert"><ClinicProfileIcon name="critical" /><div><strong>{copy.checkFields}</strong><p>{errorCount} {errorCount === 1 ? copy.fieldAttention : copy.fieldsAttention}</p></div></div>}
        <div className="cp-form-grid">
          <ClinicProfileField label={copy.name} registration={register('name')} error={errors.name?.message} autoComplete="organization" disabled={mutation.isPending} />
          {!setup&&<ClinicProfileStatusField control={form.control} copy={copy} error={errors.status?.message} disabled={mutation.isPending} />}
          <ClinicProfileField label={copy.phone} registration={register('phone')} error={errors.phone?.message} type="tel" autoComplete="tel" dir="ltr" disabled={mutation.isPending} />
          <ClinicProfileLogoUpload logo={logo} error={logoError} copy={copy} onChoose={chooseLogo} onRemove={removeLogo} disabled={mutation.isPending} />
        </div>
        {setup&&<><hr className="cp-setup-divider"/><div><h3>{copy.firstBranch??'First branch'}</h3><p className="cp-muted">{copy.firstBranchHint??'Every clinic needs at least one branch. You can add more later from Branches.'}</p></div><div className="cp-form-grid"><ClinicProfileField label={copy.branchName??'Branch name'} registration={register('branchName')} error={errors.branchName?.message} disabled={mutation.isPending}/><ClinicProfileField label={copy.branchPhone??'Branch phone (optional)'} registration={register('branchPhone')} error={errors.branchPhone?.message} type="tel" disabled={mutation.isPending}/><div className="cp-branch-address"><ClinicProfileField label={copy.branchAddress??'Address (optional)'} registration={register('branchAddress')} error={errors.branchAddress?.message} disabled={mutation.isPending}/></div></div></>}
        {form.watch('status')==='Closed'&&!setup&&<p className="cp-closing-warning">{copy.closingWarning??'Keeps historical data but blocks creating or changing records.'}</p>}
        {mutation.isError && <p className="cp-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
      </div>
      <footer><ClinicButton size="medium" onClick={close} disabled={mutation.isPending}>{copy.cancel}</ClinicButton>
        <ClinicButton size="medium" variant="primary" type="submit" disabled={mutation.isPending || readingLogo}>{mutation.isPending ? copy.saving : copy.save}</ClinicButton></footer>
    </form>
  </dialog>
}
