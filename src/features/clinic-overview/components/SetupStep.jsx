import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicIcon from '../../../shared/components/ClinicIcon'
import { setupSteps } from '../constants/setupSteps'

export default function SetupStep({ step, number, arabic = false, compact = false, onSelect }) {
  const locked = step.state === 'locked'
  const title = arabic ? step.titleAr : step.title
  const dependencies = step.missing.map(id => setupSteps.find(item => item.id === id)).map(item => arabic ? item.titleAr : item.title).join(arabic ? '، ' : ', ')
  return <div className={`setup-step setup-step-${step.state}${compact ? ' setup-step-compact' : ''}`}>
    <span className="setup-marker">{step.state === 'done' ? <ClinicIcon name={compact ? 'checkSmall' : 'check'} /> : compact ? locked && <ClinicIcon name="lock" /> : number}</span>
    <div className="setup-step-copy">
      {compact ? <button type="button" className="setup-item-label" disabled={locked} onClick={() => onSelect?.(step)}>{title}</button> : <strong>{title}</strong>}
      {!compact && <p>{locked && <ClinicIcon name="lock" />}{locked ? `${arabic ? 'يتطلب: ' : 'Needs: '}${dependencies}` : arabic ? step.descriptionAr : step.description}</p>}
    </div>
    {!compact && <ClinicButton variant={step.state === 'next' ? 'primary' : step.state === 'done' ? 'ghost' : 'secondary'} disabled={locked} onClick={() => onSelect?.(step)} aria-label={`${step.state === 'done' ? arabic ? 'تعديل' : 'Edit' : arabic ? 'إعداد' : 'Set up'}: ${title}`}>
      {locked && <ClinicIcon name="buttonLock" />}{step.state === 'done' ? arabic ? 'تعديل' : 'Edit' : arabic ? 'إعداد' : 'Set up'}
    </ClinicButton>}
  </div>
}
