import { useTranslation } from 'react-i18next'
import useAuthMutations from '../hooks/useAuthMutations'
export default function SignOutButton() {
  const { logoutMutation } = useAuthMutations()
  const { i18n } = useTranslation()
  return <button type="button" className="clinic-button clinic-button-secondary" disabled={logoutMutation.isPending} onClick={() => logoutMutation.mutate()}>{i18n.language.startsWith('ar') ? 'تسجيل الخروج' : 'Sign out'}</button>
}
