import {useState} from 'react'
import {Navigate, useLocation, useNavigate} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import AuthLayout from '../components/AuthLayout'
import useAuth from '../hooks/useAuth'
import useBranch from '../hooks/useBranch'
import {authCopy} from '../constants/authCopy'
import {branchSelectionCopy} from '../constants/branchSelectionCopy'
import {authPaths} from '../constants/authRoutes'
import {clinicDestination} from '../utils/branchAccess'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import building from '../../../assets/auth/building.svg'
import pin from '../../../assets/auth/pin.svg'
import '../styles/auth.css'
import '../styles/branchSelection.css'

export default function SelectBranchPage() {
  const {i18n} = useTranslation(), arabic = i18n.language.startsWith('ar')
  const copy = branchSelectionCopy[arabic ? 'ar' : 'en']
  const auth = useAuth(), branch = useBranch(), location = useLocation(), navigate = useNavigate()
  const [choice, setChoice] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const destination = clinicDestination(location.state?.from)
  const selected = branch.branches.find(item => item.id === choice)?.id ?? branch.activeBranchId
  if (!auth.isAuthenticated) return <Navigate to={authPaths.login} replace state={{from: destination}}/>
  if (branch.clinicWide) return <Navigate to={destination} replace/>
  function submit(event) {
    event.preventDefault(); setSubmitted(true)
    if (selected && branch.selectBranch(selected)) navigate(destination, {replace: true})
  }
  return <AuthLayout copy={authCopy[arabic ? 'ar' : 'en']} arabic={arabic} onToggleLanguage={() => i18n.changeLanguage(arabic ? 'en' : 'ar')} title={copy.title} subtitle={copy.subtitle} page="select-branch">
    <div className="branch-choice-account"><span>{auth.user.name.replace(/^Dr\.\s*/, '').split(' ').slice(0, 2).map(word => word[0]).join('')}</span><div><small>{copy.signedIn}</small><strong>{auth.user.name}</strong><p>{auth.user.email}</p></div></div>
    {branch.isPending ? <p className="branch-choice-loading" role="status">{copy.loading}</p> : branch.isError ? <div className="branch-choice-empty"><p role="alert">{getErrorMessage(branch.error)}</p><button type="button" className="auth-primary" onClick={() => branch.refetch()}>{copy.retry}</button></div> : branch.branches.length ? <form onSubmit={submit} className="branch-choice-form">
      <fieldset><legend>{copy.assigned} <span>{branch.branches.length} {copy.count}</span></legend>
        <div className="branch-choice-options">{branch.branches.map(item => <label key={item.id} className={`branch-choice-card${selected === item.id ? ' is-selected' : ''}`}>
          <input type="radio" name="branch" value={item.id} checked={selected === item.id} onChange={() => {setChoice(item.id); setSubmitted(false)}}/>
          <span className="branch-choice-icon"><img src={building} alt=""/></span><span className="branch-choice-details"><strong>{arabic ? item.nameAr || item.name : item.name}</strong>{item.address && <span><img src={pin} alt=""/>{item.address}</span>}</span>
        </label>)}</div>
      </fieldset>
      {submitted && !selected && <p className="branch-choice-error" role="alert">{copy.choose}</p>}
      <button type="submit" className="auth-primary" disabled={!selected}>{copy.continue}</button>
    </form> : <div className="branch-choice-empty"><span className="branch-choice-icon"><img src={building} alt=""/></span><h2>{copy.noBranches}</h2><p>{copy.empty}</p></div>}
    <button type="button" className="branch-choice-signout" onClick={() => {auth.logout(); navigate(authPaths.login, {replace: true})}}>{copy.signOut}</button>
  </AuthLayout>
}
