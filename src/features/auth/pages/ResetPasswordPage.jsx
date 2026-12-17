import { Link, useOutletContext } from 'react-router-dom'
import { authPaths } from '../constants/authRoutes'
import key from '../../../assets/auth/key.svg'
import eyeReset from '../../../assets/auth/eye-reset.svg'
import codeIcon from '../../../assets/auth/code.svg'
import adminInfo from '../../../assets/auth/admin-info.svg'
import AuthAlert from '../components/AuthAlert'
import AuthField from '../components/AuthField'
import AuthEmailField from '../components/AuthEmailField'
import usePasswordResetForm from '../hooks/usePasswordResetForm'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function ResetPasswordPage() {
  const { page, copy, arabic } = useOutletContext()
  const { form, mutation, submit, messages } = usePasswordResetForm(page, arabic)
  const { register, formState: { errors } } = form
  if (page === 'forgot-password') return <form className="auth-form" onSubmit={submit} noValidate aria-busy={mutation.isPending}>
    <AuthEmailField label={copy.email} registration={register('email')} error={errors.email?.message} disabled={mutation.isPending} />
    {mutation.isError && <p className="auth-form-error" role="alert">{getErrorMessage(mutation.error)}</p>}
    <button type="submit" className="auth-primary" disabled={mutation.isPending}>{mutation.isPending ? messages.sending : copy.send}</button>
    <Link className="auth-ghost" to={authPaths.login}>{copy.back}</Link>
  </form>
  if (page === 'reset-help') return <><AuthAlert title={copy.adminTitle} body={copy.adminBody} icon={adminInfo} />
    <Link className="auth-primary" to={authPaths.login}>{copy.back}</Link><Link className="auth-ghost" to={authPaths['forgot-password']}>{copy.otherEmail}</Link></>
  return <form className="auth-form" onSubmit={submit} noValidate aria-busy={mutation.isPending}>
    <AuthAlert title={copy.emailNotice} body={copy.emailBody} />
    <AuthField label={copy.resetCode} icon={codeIcon} registration={register('resetCode')} placeholder="4 8 2 9 1 7"
      inputMode="numeric" maxLength={6} dir="ltr" autoComplete="one-time-code" error={errors.resetCode?.message} disabled={mutation.isPending} />
    <AuthField label={copy.newPassword} type="password" icon={key} trailing={eyeReset} copy={copy} registration={register('newPassword')}
      placeholder="••••••••••" autoComplete="new-password" error={errors.newPassword?.message} disabled={mutation.isPending} />
    <AuthField label={copy.confirm} type="password" icon={key} trailing={eyeReset} copy={copy} registration={register('confirmation')}
      placeholder="••••••••••" autoComplete="new-password" error={errors.confirmation?.message} disabled={mutation.isPending} />
    {mutation.isError && <p className="auth-form-error" role="alert">{getErrorMessage(mutation.error)}</p>}
    <button type="submit" className="auth-primary" disabled={mutation.isPending}>{mutation.isPending ? messages.saving : copy.setPassword}</button>
    <div className="auth-row"><Link className="auth-link" to={authPaths['forgot-password']}>{copy.resend}</Link><Link className="auth-link" to={authPaths.login}>{copy.back}</Link></div>
  </form>
}
