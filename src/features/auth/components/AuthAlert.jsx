import emailInfo from '../../../assets/auth/email-info.svg';

export default function AuthAlert({tone='info',title,body,icon=emailInfo}) {
  return <div className={'auth-alert auth-alert-'+tone} role={tone==='critical'?'alert':'status'}>
    <img src={icon} alt=""/><div><strong>{title}</strong><p>{body}</p></div>
  </div>;
}
