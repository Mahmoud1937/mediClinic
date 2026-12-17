import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
export default function AccessDeniedPage() {
  const { i18n } = useTranslation()
  const arabic = i18n.language.startsWith('ar')
  return <main className="access-denied" dir={arabic ? 'rtl' : 'ltr'}>
    <h1>{arabic ? 'لا تملك صلاحية الوصول' : 'Access denied'}</h1>
    <p>{arabic ? 'تواصل مع مدير العيادة للحصول على الصلاحية المطلوبة.' : 'Contact your Clinic Admin for the required permission.'}</p>
    <Link to="/login">{arabic ? 'العودة لتسجيل الدخول' : 'Back to sign in'}</Link>
  </main>
}
