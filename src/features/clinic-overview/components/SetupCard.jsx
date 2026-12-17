import ClinicButton from '../../../shared/components/ClinicButton'
import ClinicIcon from '../../../shared/components/ClinicIcon'
import { clinicAssets } from '../../../shared/constants/clinicAssets'
import { getSetupState, setupSteps } from '../constants/setupSteps'
import SetupStep from './SetupStep'

export default function SetupCard({ completedIds = [], compact = false, arabic = false, search = '', onStepSelect, onOpenChecklist }) {
  const steps = getSetupState(setupSteps, completedIds)
  const completed = steps.filter(step => step.state === 'done').length
  const next = steps.find(step => step.state === 'next')
  const title = compact ? arabic ? 'أكمل إعداد عيادتك' : 'Finish setting up your clinic' : completed ? arabic ? `واصل، متبقي ${steps.length - completed} خطوات` : `Keep going, ${steps.length - completed} steps left` : arabic ? 'لنبدأ إعداد عيادتك من الصفر' : "Let's set up your clinic from scratch"
  const visibleSteps = steps.filter(step => `${step.title} ${step.titleAr}`.toLowerCase().includes(search.toLowerCase()))
  return <section className={`setup-card${compact ? ' setup-card-compact' : ''}`} aria-labelledby="setup-title">
    <div className="setup-summary">
      {!compact && <p className="setup-kicker">{completed ? arabic ? 'الإعداد جارٍ' : 'Setup in progress' : arabic ? 'عيادة جديدة' : 'New clinic'}</p>}
      <h2 id="setup-title">{title}</h2>
      <p className="setup-description">{compact ? arabic ? 'تظل بعض خيارات الحجز والفوترة محدودة حتى اكتمال هذه الخطوات.' : 'Online booking and billing stay limited until these are done. Shown only while setup is incomplete.' : arabic ? 'كل خطوة تفتح الخطوات التي تعتمد عليها. يمكنك المغادرة والعودة؛ تقدمك محفوظ.' : 'Each step unlocks the ones that depend on it. You can leave and come back; progress is kept.'}</p>
      <progress className="setup-progress" value={completed} max={steps.length} aria-label={arabic ? 'تقدم الإعداد' : 'Setup progress'} />
      <p className="setup-count">{arabic ? `اكتمل ${completed} من ${steps.length}` : `${completed} of ${steps.length} complete`}</p>
      <ClinicButton className="setup-continue" onClick={() => compact ? onOpenChecklist?.() : next && onStepSelect?.(next)} disabled={!compact && !next} size={compact ? 'small' : 'medium'}>
        {compact ? arabic ? 'فتح قائمة الإعداد' : 'Open setup checklist' : `${completed ? arabic ? 'متابعة: ' : 'Continue: ' : arabic ? 'ابدأ: ' : 'Start: '}${next ? arabic ? next.titleAr : next.title : arabic ? 'مكتمل' : 'Complete'}`}
        {!compact && <ClinicIcon name="arrow" />}
      </ClinicButton>
      {!compact && <img className="setup-robot" src={clinicAssets.robot} alt="" />}
    </div>
    <div className="setup-steps">{visibleSteps.length ? visibleSteps.map(step => <SetupStep key={step.id} step={step} number={steps.indexOf(step) + 1} arabic={arabic} compact={compact} onSelect={onStepSelect} />) : <p className="setup-empty">{arabic ? 'لا توجد نتائج' : 'No matching steps'}</p>}</div>
  </section>
}
