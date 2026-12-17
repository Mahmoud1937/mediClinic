import { useId, useState } from 'react'
import eye from '../../../assets/auth/eye.svg'

export default function AuthField({ label, icon, type = 'text', copy, invalid, error, registration, trailing = eye, ...props }) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const password = type === 'password'
  return <div className="auth-field">
    <label htmlFor={id}>{label}</label>
    <div className={'auth-input' + (invalid || error ? ' auth-input-invalid' : '')}>
      <img src={icon} alt="" />
      <input id={id} type={password && visible ? 'text' : type} aria-invalid={!!(invalid || error)} aria-describedby={error ? `${id}-error` : undefined} {...registration} {...props} />
      {password && <button type="button" className="auth-eye" aria-label={visible ? copy.hide : copy.show} aria-pressed={visible}
        onClick={() => setVisible(value => !value)}><img src={trailing} alt="" /></button>}
    </div>
    {error && <p className="auth-form-error" id={`${id}-error`} role="alert">{error}</p>}
  </div>
}
