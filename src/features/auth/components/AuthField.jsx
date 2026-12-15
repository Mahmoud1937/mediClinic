import {useId, useState} from 'react';
import eye from '../../../assets/auth/eye.svg';

export default function AuthField({label,icon,type='text',copy,invalid,trailing=eye,...props}) {
  const id=useId();
  const [visible,setVisible]=useState(false);
  const password=type==='password';
  return <div className="auth-field">
    <label htmlFor={id}>{label}</label>
    <div className={'auth-input'+(invalid?' auth-input-invalid':'')}>
      <img src={icon} alt=""/>
      <input id={id} type={password&&visible?'text':type} aria-invalid={invalid||undefined} {...props}/>
      {password&&<button type="button" className="auth-eye" aria-label={visible?copy.hide:copy.show} aria-pressed={visible}
        onClick={()=>setVisible(value=>!value)}><img src={trailing} alt=""/></button>}
    </div>
  </div>;
}
