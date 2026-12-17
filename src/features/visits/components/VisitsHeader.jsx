import {Link} from 'react-router-dom'
export default function VisitsHeader({t,all=false}){
  return <header className="visits-page-header"><div><h1>{t('visits')}</h1><p>{t('subtitle')}</p></div><div className="visits-header-actions">
    <nav className="visits-view-switch" aria-label={t('visits')}><Link to="/clinic/visits" aria-current={!all?'page':undefined}>{t('waitingRoom')}</Link><Link to="/clinic/visits/all" aria-current={all?'page':undefined}>{t('allVisits')}</Link></nav>
  </div></header>
}
