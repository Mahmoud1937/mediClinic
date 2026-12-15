import mail from '../../../assets/auth/mail.svg'
import AuthField from './AuthField'

export default function AuthEmailField({label, value, onChange, invalid}) {
  return <AuthField label={label} type="email" name="email" icon={mail} value={value} dir="ltr"
    onChange={event=>onChange(event.target.value)} required autoComplete="username" invalid={invalid}/>;
}
