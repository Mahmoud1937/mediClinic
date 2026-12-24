import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import { visitType } from '../constants/visitTypes'
import { removeOverride } from '../services/visitTypesService'
import useVisitTypesMutation from '../hooks/useVisitTypesMutation'

export default function RemoveOverrideDialog({ override, doctorName, onClose, onRemoved }) {
  const mutation = useVisitTypesMutation(removeOverride, () => onRemoved('Override removed.'))
  return <DirectoryDialog title="Remove this override?" width={480} danger busy={mutation.isPending} actionLabel="Remove" onClose={onClose}
    onSubmit={event => { event.preventDefault(); mutation.mutate({ id: override.id, doctorName }) }}>
    <p>{doctorName} will use the clinic default for {visitType(override.type).label}.</p>
    {mutation.isError && <p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
