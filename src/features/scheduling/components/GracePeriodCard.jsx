import SchedulingIcon from './SchedulingIcon'

export default function GracePeriodCard({ minutes }) {
  return <section className="scheduling-section" aria-labelledby="scheduling-grace">
    <div className="scheduling-section-header">
      <span className="scheduling-tile"><SchedulingIcon name="timer" /></span>
      <div><h2 id="scheduling-grace">Grace period</h2><p>How long after the scheduled start a patient still counts as on time.</p></div>
    </div>
    <div className="scheduling-setting">
      <div><strong>Grace period</strong><p>Measured from the appointment&apos;s start time to the check-in time.</p></div>
      <span>{minutes} min</span>
    </div>
    <div className="scheduling-bar">
      <div className="scheduling-bar-track"><span>On time</span><span>Grace · {minutes} min</span><span>Late</span></div>
      <div className="scheduling-bar-axis"><span>Scheduled start</span><span>+{minutes} min</span><span>Later</span></div>
    </div>
  </section>
}
