import ClinicButton from '../../../shared/components/ClinicButton'
import AppointmentIcon from './AppointmentIcon'

export default function AppointmentEmptyState({ type = 'empty', arabic = false, onAction }) {
  const copy = {
    empty: arabic ? ['لا توجد مواعيد بعد','احجز أول موعد من هنا أو من ملف المريض.','موعد جديد'] : ['No appointments yet',"Book the first appointment from here or from a patient's record.",'New appointment'],
    search: arabic ? ['لا توجد نتائج','لا توجد مواعيد تطابق هذه الفلاتر.','مسح الفلاتر'] : ['No matches','Nothing matches these filters.','Clear filters'],
    closed: arabic ? ['الفرع مغلق في هذا اليوم','لم يتم تحديد ساعات عمل لهذا اليوم.'] : ['The branch is closed this day','No opening hours are set for this weekday.'],
    unavailable: arabic ? ['هذا الموعد غير متاح','الموعد غير موجود أو يتبع فرعًا خارج نطاق الوصول.','العودة للمواعيد'] : ["This appointment isn't available","It doesn't exist or belongs to a branch outside your access.",'Back to appointments'],
  }[type]
  return <section className="appointment-empty"><span className="appointment-empty-icon"><AppointmentIcon name={type === 'search' ? 'emptySearch' : 'emptyCalendar'} /></span><h2>{copy[0]}</h2><p>{copy[1]}</p>{copy[2] && <ClinicButton variant="primary" size="medium" onClick={onAction}>{type==='empty'&&<AppointmentIcon name="emptyPlus"/>}{copy[2]}</ClinicButton>}</section>
}
