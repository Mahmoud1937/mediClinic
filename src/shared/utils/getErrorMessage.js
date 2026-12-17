import i18n from '../../localization/i18n'
const messages = {
  doctorUser:['Choose an active Doctor user who does not already have a profile.','اختر مستخدمًا نشطًا بدور طبيب ليس لديه ملف بالفعل.'],
  specialtyDisabled:['Choose an enabled specialty.','اختر تخصصًا مفعّلًا.'],
  duplicateLicense:['This licence number is already used by another doctor.','رقم الترخيص مستخدم لطبيب آخر.'],
  recordMissing:['This record is no longer available.','هذا السجل لم يعد متاحًا.'],
  unknown: ['Something went wrong. Please try again.', 'حدث خطأ. حاول مرة أخرى.'],
  storage: ['Your changes could not be saved on this device.', 'تعذّر حفظ التغييرات على هذا الجهاز.'],
  unauthorized: ['Please sign in again.', 'سجّل الدخول مرة أخرى.'],
  forbidden: ['You do not have permission to perform this action.', 'ليس لديك صلاحية لتنفيذ هذا الإجراء.'],
  credentials: ['The email or password is incorrect.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'],
  previewDisabled: ['The sign-in service is not configured.', 'لم يتم إعداد خدمة تسجيل الدخول بعد.'],
  resetCode: ['The reset code is incorrect or has expired. Request a new code.', 'رمز الاستعادة غير صحيح أو انتهت صلاحيته. اطلب رمزًا جديدًا.'],
  patient: ['Choose a patient first.', 'اختر مريضًا أولًا.'],
  patientName: ['Enter the patient name.', 'أدخل اسم المريض.'],
  mrn: ['Enter a unique MRN.', 'أدخل رقم مريض غير مستخدم.'],
  nationalId: ['Enter a unique 14-digit national ID.', 'أدخل رقمًا قوميًّا غير مستخدم من ١٤ رقمًا.'],
  phone: ['Enter a valid phone number.', 'أدخل رقم هاتف صحيحًا.'],
  birthDate: ['Choose a valid date of birth.', 'اختر تاريخ ميلاد صحيحًا.'],
  date: ['Choose a valid appointment date.', 'اختر تاريخ موعد صحيحًا.'],
  slot: ['Choose an available time slot.', 'اختر وقتًا متاحًا.'],
  doctor: ['Choose a doctor assigned to the selected branch.', 'اختر طبيبًا تابعًا للفرع المحدد.'],
  reason: ['Give a reason for the patient record.', 'أدخل سببًا لتسجيله بملف المريض.'],
  message: ['Enter a message of up to 500 characters and a patient phone number.', 'أدخل رسالة حتى ٥٠٠ حرف مع رقم هاتف للمريض.'],
  unavailable: ['This appointment is no longer available.', 'هذا الموعد لم يعد متاحًا.'],
  transition: ['This action is not available for the current appointment state.', 'هذا الإجراء غير متاح في حالة الموعد الحالية.'],
  corruptData: ['The saved appointment data could not be read. Restore a valid browser record and try again.', 'تعذّرت قراءة بيانات المواعيد المحفوظة. استعد نسخة صحيحة وحاول مجددًا.'],
  network: ['Unable to connect. Please try again.', 'تعذّر الاتصال. حاول مرة أخرى.'],
}
export default function getErrorMessage(error) {
  const status = error?.response?.status
  const code = messages[error?.code] ? error.code : status === 401 ? 'unauthorized' : status === 403 ? 'forbidden' : error?.isAxiosError ? 'network' : 'unknown'
  return (messages[code] ?? messages.unknown)[i18n.language.startsWith('ar') ? 1 : 0]
}
