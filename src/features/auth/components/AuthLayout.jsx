import {useEffect, useRef, useState} from 'react';
import panelImage from '../../../assets/auth/panel.png';
import logo from '../../../assets/auth/logo.svg';
import logoOnBlue from '../../../assets/auth/logo-on-blue.svg';
import shield from '../../../assets/auth/shield.svg';
import building from '../../../assets/auth/building.svg';
import pin from '../../../assets/auth/pin.svg';
import globe from '../../../assets/auth/globe.svg';
import footerRule from '../../../assets/auth/footer-rule.svg';

function BrandPanel({copy,arabic}) {
  return <aside className="auth-brand" aria-label={copy.brandTitle.join(' ')}>
    {arabic ? <div className="auth-brand-chip"><span><img src={logoOnBlue} alt=""/></span><b lang="en">Clinic</b></div>
      : <img className="auth-brand-image" src={panelImage} alt=""/>}
    <div className="auth-brand-message">
      <p className="auth-brand-heading">{copy.brandTitle.map(line=><span key={line}>{line}</span>)}</p>
      <p className="auth-brand-description">{copy.brandDescription}</p>
      <ul className="auth-brand-benefits">{copy.benefits.map((benefit,index)=><li key={benefit}>
        <img src={[shield,building,pin][index]} alt=""/><span>{benefit}</span>
      </li>)}</ul>
    </div>
    {arabic&&<p className="auth-demo-note">عرض توضيحي. لا توجد بيانات مرضى حقيقية.</p>}
  </aside>;
}

function Heading({title,subtitle,arabic}) {
  return <div className="auth-heading">
    <div className="auth-logo"><img src={logo} alt={arabic?'كلينك':''}/>{!arabic&&<span>CLINIC</span>}</div>
    <h1>{title}</h1><p>{subtitle}</p>
  </div>;
}

function LinksDialog({notice,close,copy}) {
  const ref=useRef(null);
  useEffect(()=>{
    const dialog=ref.current;
    if (!dialog.open) dialog.showModal();
    return ()=>{if(dialog.open)dialog.close();};
  },[]);
  return <dialog className="auth-dialog" ref={ref} onCancel={event=>{event.preventDefault();close();}} aria-label={copy.footer[notice]}>
    <h2>{copy.footer[notice]}</h2><p>{copy.footerBody[notice]}</p>
    <button className="auth-primary" type="button" onClick={close}>{copy.close}</button>
  </dialog>;
}

export default function AuthLayout({copy, arabic, onToggleLanguage, title, subtitle, page, children}) {
  const [notice, setNotice] = useState(null);

  return <div className={'auth-layout'+(arabic?' auth-rtl':'')} lang={arabic?'ar':'en'} dir={arabic?'rtl':'ltr'}>
    <BrandPanel copy={copy} arabic={arabic}/>
    <main className="auth-main">
      <button type="button" className="auth-language" onClick={onToggleLanguage} lang={arabic?'en':'ar'}>
        <img src={globe} alt=""/>{arabic?'English':'العربية'}
      </button>
      <div className="auth-card" key={page}>
        <Heading arabic={arabic} title={title} subtitle={subtitle}/>
        {children}
      </div>
      {!arabic&&<footer className="auth-footer"><img src={footerRule} alt=""/>
        <div><span>© 2026 Clinic</span><nav aria-label="Clinic information">{copy.footer.map((label,index)=><button key={label}
          type="button" onClick={()=>setNotice(index)}>{label}</button>)}</nav></div>
      </footer>}
      {notice!==null&&<LinksDialog notice={notice} copy={copy} close={()=>setNotice(null)}/>}
    </main>
  </div>;
}
