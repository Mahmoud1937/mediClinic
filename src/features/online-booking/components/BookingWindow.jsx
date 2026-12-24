import { useEffect, useState } from 'react'
import { formatDays, formatLead } from '../constants/onlineBooking'
import OnlineBookingIcon from './OnlineBookingIcon'

const slotTime = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
const lastDay = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export default function BookingWindow({ windowDays, leadMinutes }) {
  // The window is counted from now, so keep the dates moving while the page is open.
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(timer)
  }, [])

  const end = new Date(now)
  end.setDate(end.getDate() + windowDays)

  return <section className="booking-section" aria-labelledby="booking-window">
    <div className="booking-section-header">
      <span className="booking-tile"><OnlineBookingIcon name="calendar" /></span>
      <div><h2 id="booking-window">Booking window</h2><p>When patients can pick a slot, counted from now.</p></div>
    </div>
    <dl className="booking-list booking-values">
      <div><dt><strong>Furthest ahead a patient can book</strong></dt><dd>{formatDays(windowDays)}</dd></div>
      <div><dt><strong>Minimum notice before a slot</strong></dt><dd>{formatLead(leadMinutes)}</dd></div>
    </dl>
    <div className="booking-bar">
      <div className="booking-bar-track"><span>{formatLead(leadMinutes)}</span><span>Bookable slots</span></div>
      <div className="booking-bar-axis"><span>Now</span><span>{slotTime.format(now + leadMinutes * 60_000)}</span><span>{lastDay.format(end)}</span></div>
    </div>
  </section>
}
