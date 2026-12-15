import { Link, useOutletContext } from 'react-router-dom'
import { authPaths } from '../constants/authRoutes'
import key from '../../../assets/auth/key.svg';
import eyeReset from '../../../assets/auth/eye-reset.svg';
import codeIcon from '../../../assets/auth/code.svg';
import adminInfo from '../../../assets/auth/admin-info.svg';
import AuthAlert from '../components/AuthAlert.jsx';
import AuthField from '../components/AuthField.jsx';
import AuthEmailField from '../components/AuthEmailField.jsx';

export default function ResetPasswordPage() {
  const { page, copy, preview } = useOutletContext();
  if (page === 'forgot-password') {
    return <form className="auth-form" onSubmit={preview.requestReset}>
      <AuthEmailField label={copy.email} value={preview.email} onChange={preview.setEmail}/>
      <button type="submit" className="auth-primary">{copy.send}</button>
      <Link className="auth-ghost" to={authPaths['login']}>{copy.back}</Link>
    </form>;
  }

  if (page === 'reset-help') {
    return <>
      <AuthAlert title={copy.adminTitle} body={copy.adminBody} icon={adminInfo}/>
      <Link className="auth-primary" to={authPaths['login']}>{copy.back}</Link>
      <Link className="auth-ghost" to={authPaths['forgot-password']}>{copy.otherEmail}</Link>
    </>;
  }

  return <form className="auth-form" onSubmit={preview.finishReset}>
    <AuthAlert title={copy.emailNotice} body={copy.emailBody}/>
    <AuthField label={copy.resetCode} name="resetCode" icon={codeIcon} placeholder="4 8 2 9 1 7" required inputMode="numeric"
      pattern="[0-9]{6}" maxLength={6} dir="ltr" autoComplete="one-time-code"/>
    <AuthField label={copy.newPassword} name="newPassword" type="password" icon={key} trailing={eyeReset} copy={copy}
      placeholder="••••••••••" required autoComplete="new-password"/>
    <AuthField label={copy.confirm} name="confirmation" type="password" icon={key} trailing={eyeReset} copy={copy}
      placeholder="••••••••••" required invalid={preview.resetError} aria-describedby={preview.resetError?'auth-password-match':undefined}
      onChange={preview.clearResetError} autoComplete="new-password"/>
    {preview.resetError&&<p className="auth-form-error" id="auth-password-match" role="alert">{copy.mismatch}</p>}
    <button type="submit" className="auth-primary">{copy.setPassword}</button>
    <div className="auth-row">
      <Link className="auth-link" to={authPaths['forgot-password']}>{copy.resend}</Link>
      <Link className="auth-link" to={authPaths['login']}>{copy.back}</Link>
    </div>
  </form>;
}
