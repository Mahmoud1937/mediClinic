import toast from 'react-hot-toast'
import getErrorMessage from './getErrorMessage'
import applyServerErrors from './applyServerErrors'

export default function handleMutationError(error, { setError, notify = false } = {}) {
  applyServerErrors(error, setError)
  if (notify) toast.error(getErrorMessage(error))
}
