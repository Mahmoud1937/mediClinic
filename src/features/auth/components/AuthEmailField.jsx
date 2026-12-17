import mail from '../../../assets/auth/mail.svg'
import AuthField from './AuthField'
export default function AuthEmailField({ label, ...props }) {
  return <AuthField label={label} type="email" name="email" icon={mail} dir="ltr" autoComplete="username" {...props} />
}
