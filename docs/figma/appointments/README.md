# Appointments reference and implementation

Source: the requested Figma Appointments section, node `460:5430`. The 20 scoped references and PNG previews are saved here; shared assets are in `src/assets/appointments`.

## Routes and interactions

- `/clinic/appointments`: list, statistics, status tabs, search, date/doctor/source filters, sorting and pagination.
- `/clinic/appointments/calendar`: day calendar, week navigator, branch filtering, closed branch state and appointment links.
- `/clinic/appointments/new`: find an existing patient and book a free slot.
- `/clinic/appointments/register`: register a patient and book in the same form.
- `/clinic/appointments/:appointmentId`: patient header, booking details, visit state, messages, status and change history. Example source states: `apt-6` confirmed, `apt-5` pending, `apt-7` needs reschedule, `apt-2` completed, `apt-8` cancelled; an unknown ID displays Not available.
- `?state=empty`, `?state=no-matches`, and `?state=loading` expose the supplied reference states on the list route. Empty and no-match states also appear from ordinary dates and filters.

The details page opens the supplied cancellation, rescheduling, no-show, rejection, approval and message dialogs. Booking validates free slots, doctor leave and Friday closure. Patient registration validates required fields, MRN uniqueness, phone format and optional national ID. Related links return to appointments or open the doctor calendar for the booking date.

## Data boundary

The sample date is December 15, 2026, matching Figma. Records are stored under `clinic-appointments-preview-v1` in browser local storage. Changes are local previews; there is no backend authentication, medical record integration or external message delivery. New confirmations and messages are marked Queued. A related patient or visit action shows the local record summary; those separate modules are outside this design section.

## Verification

Run `npm run lint`, `npm run build`, and (with Vite and headless Chrome debugging at port 9223) `node scripts/verify-appointments.mjs`. Browser checks exercise the main workflow, persistent local updates, unavailable/empty/loading states, RTL/mobile layouts and the dimensions of every visible static SVG asset. Test data is isolated and the previous local storage is restored afterward. Screenshots are saved in the system temporary directory.
