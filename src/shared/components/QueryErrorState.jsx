import { useTranslation } from 'react-i18next'
import getErrorMessage from '../utils/getErrorMessage'
import ClinicButton from './ClinicButton'

export default function QueryErrorState({ error, onRetry }) {
  const { i18n } = useTranslation()
  return <section className="query-error-state" role="alert"><p>{getErrorMessage(error)}</p>
    {onRetry && <ClinicButton onClick={onRetry}>{i18n.language.startsWith('ar') ? 'حاول مرة أخرى' : 'Try again'}</ClinicButton>}
  </section>
}
