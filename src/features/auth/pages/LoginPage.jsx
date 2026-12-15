import { Link, useOutletContext } from 'react-router-dom'
import { authPaths } from '../constants/authRoutes'
import key from '../../../assets/auth/key.svg';
import critical from '../../../assets/auth/critical.svg';
import check from '../../../assets/auth/check.svg';
import spinner from '../../../assets/auth/spinner.svg';
import pending from '../../../assets/auth/pending.svg';
import success from '../../../assets/auth/success.svg';
import AuthAlert from '../components/AuthAlert.jsx';
import AuthField from '../components/AuthField.jsx';
import AuthEmailField from '../components/AuthEmailField.jsx';

export default function LoginPage() {
  const { page, copy, preview, arabic } = useOutletContext();
  if (page === 'login-check') {
    if (preview.verified) {
      return <>
        <AuthAlert tone="success" icon={success}
          title={arabic ? 'اكتملت معاينة تسجيل الدخول.' : 'Sign-in preview complete.'}
          body={arabic ? 'مساحة عمل العيادة غير مربوطة بعد في المشروع.' : 'The clinic workspace is not connected yet.'}/>
        <Link className="auth-primary" to={authPaths.login}>{copy.back}</Link>
      </>;
    }

    return <ol className="auth-steps" aria-live="polite">
      {copy.steps.map((step,index)=><li key={step} data-step={index}>
        <span><img src={[check, check, spinner, pending][index]} alt=""/></span>{step}
      </li>)}
    </ol>;
  }

  const invalid = page === 'login-error';
  const resetComplete = page === 'reset-complete';
  return <form className="auth-form" onSubmit={preview.signIn}>
    {invalid&&<AuthAlert tone="critical" icon={critical} title={copy.invalidTitle} body={copy.invalidBody}/>}
    {resetComplete&&<AuthAlert tone="success" icon={success} title={copy.doneTitle} body={copy.doneBody}/>}
    <AuthEmailField label={copy.email} value={preview.email} onChange={preview.setEmail} invalid={invalid}/>
    <AuthField label={copy.password} type="password" name="password" icon={key} copy={copy} autoComplete="current-password"
      placeholder={resetComplete?'':'••••••••••'} invalid={invalid}/>
    <div className="auth-row">
      <label className="auth-remember">
        <input type="checkbox" checked={preview.remember} onChange={event=>preview.setRemember(event.target.checked)}/>
        {copy.remember}
      </label>
      <Link className="auth-link" to={authPaths['forgot-password']}>{copy.forgot}</Link>
    </div>
    <button type="submit" className="auth-primary">{copy.signIn}</button>
  </form>;
}
