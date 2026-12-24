import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import key from '../../../assets/auth/key.svg'
import critical from '../../../assets/auth/critical.svg'
import check from '../../../assets/auth/check.svg'
import spinner from '../../../assets/auth/spinner.svg'
import pending from '../../../assets/auth/pending.svg'
import success from '../../../assets/auth/success.svg'
import AuthAlert from '../components/AuthAlert'
import AuthField from '../components/AuthField'
import AuthEmailField from '../components/AuthEmailField'
import useLoginForm from '../hooks/useLoginForm'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function LoginPage() {
  const { page, copy, arabic } = useOutletContext()
  const { form, submit, mutation, messages } = useLoginForm(page, arabic)
  const { register, formState: { errors } } = form
  const [showAccessHelp, setShowAccessHelp] = useState(false)
  if (page === 'login-check') return <ol className="auth-steps" aria-live="polite">
    {copy.steps.map((step, index) => <li key={step} data-step={index}><span><img src={[check, check, spinner, pending][index]} alt="" /></span>{step}</li>)}
  </ol>
  const deactivated = mutation.error?.code === 'deactivated'
  const invalid = page === 'login-error' || (mutation.isError && !deactivated)
  const resetComplete = page === 'reset-complete'
  return <form className="auth-form" onSubmit={submit} noValidate aria-busy={mutation.isPending}>
    {deactivated && <AuthAlert tone="critical" icon={critical} title={copy.deactivatedTitle} body={copy.deactivatedBody} />}
    {invalid && <AuthAlert tone="critical" icon={critical} title={mutation.isError ? getErrorMessage(mutation.error) : copy.invalidTitle} body={copy.invalidBody} />}
    {resetComplete && <AuthAlert tone="success" icon={success} title={copy.doneTitle} body={copy.doneBody} />}
    <AuthEmailField label={copy.email} registration={register('email')} invalid={invalid} error={errors.email?.message} disabled={mutation.isPending} />
    <AuthField label={copy.password} type="password" name="password" icon={key} copy={copy} autoComplete="current-password"
      registration={register('password')} placeholder={resetComplete ? '' : '••••••••••'} invalid={invalid} error={errors.password?.message} disabled={mutation.isPending} />
    <div className="auth-row"><label className="auth-remember"><input type="checkbox" {...register('remember')} disabled={mutation.isPending} />{copy.remember}</label></div>
    <button type="submit" className="auth-primary" disabled={mutation.isPending}>{mutation.isPending ? messages.signingIn : copy.signIn}</button>
    <p className="auth-access">{copy.noAccess} <button type="button" className="auth-access-link" aria-expanded={showAccessHelp}
      onClick={() => setShowAccessHelp(value => !value)}>{copy.askAdmin}</button></p>
    {showAccessHelp && <AuthAlert title={copy.accessTitle} body={copy.accessBody} />}
  </form>
}
