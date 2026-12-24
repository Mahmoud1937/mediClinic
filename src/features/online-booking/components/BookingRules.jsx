import OnlineBookingIcon from './OnlineBookingIcon'

const rules = [
  { name: 'isEnabled', title: 'Public booking', on: ['On', 'Public booking is available'], off: ['Off', 'Public booking is turned off'] },
  { name: 'requiresApproval', title: 'Staff approval', on: ['Required', 'Online bookings start as Pending approval and need staff approval'], off: ['Not required', 'Online bookings are confirmed without staff approval'] },
  { name: 'allowsNewPatients', title: 'New patients', on: ['Allowed', 'New, unregistered patients can book'], off: ['Not allowed', 'Only registered patients can book'] },
]

export default function BookingRules({ settings }) {
  return <section className="booking-section" aria-labelledby="booking-rules">
    <div className="booking-section-header">
      <span className="booking-tile"><OnlineBookingIcon name="globe" /></span>
      <div><h2 id="booking-rules">Booking rules</h2><p>Who can book online and whether staff confirm it.</p></div>
    </div>
    <dl className="booking-list">
      {rules.map(rule => {
        const [state, description] = settings[rule.name] ? rule.on : rule.off
        return <div key={rule.name}>
          <dt><strong>{rule.title}</strong><small>{description}</small></dt>
          <dd className={`booking-state${settings[rule.name] ? ' is-on' : ''}`}><span aria-hidden="true" />{state}</dd>
        </div>
      })}
    </dl>
  </section>
}
