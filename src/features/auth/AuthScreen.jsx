import { Outlet, useMatches } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AuthLayout from './components/AuthLayout'
import { authCopy } from './constants/authCopy'
import { resetPages } from './constants/authRoutes'
import useAuthPreview from './hooks/useAuthPreview'
import './styles/auth.css'

export default function AuthScreen() {
  const { i18n } = useTranslation()
  const arabic = i18n.language === 'ar'
  const page = useMatches().at(-1)?.handle?.authPage ?? 'login'
  const preview = useAuthPreview(page)
  const copy = authCopy[arabic ? 'ar' : 'en']
  const resetFlow = resetPages.has(page)

  return (
    <AuthLayout
      copy={copy}
      arabic={arabic}
      onToggleLanguage={() => i18n.changeLanguage(arabic ? 'en' : 'ar')}
      title={resetFlow ? copy.resetTitle : copy.signInTitle}
      subtitle={resetFlow ? copy.resetSubtitle : copy.signInSubtitle}
      page={page}
    >
      <Outlet context={{ page, copy, preview, arabic }} />
    </AuthLayout>
  )
}
