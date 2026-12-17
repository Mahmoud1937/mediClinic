import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryIcon from '../../../shared/components/DirectoryIcon'
import useDoctorMutation from '../hooks/useDoctorMutation'
import {deleteDoctorRecord,setDoctorActive} from '../services/doctorsService'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function DoctorConfirmation({doctor,kind,record,t,onClose,onSaved}){
  const deletion=!!record
  const mutation=useDoctorMutation(deletion?deleteDoctorRecord:setDoctorActive,{onSuccess:onSaved})
  const title=deletion?t(kind==='education'?'deleteEducation':'deleteExperience'):t(doctor.isActive?'deactivateTitle':'reactivateTitle')
  function submit(event){event.preventDefault();if(!mutation.isPending)mutation.mutate(deletion?{doctorId:doctor.id,kind,id:record.id}:{id:doctor.id,isActive:!doctor.isActive})}
  return <DirectoryDialog title={title} width={!deletion&&doctor.isActive?520:480} onClose={onClose} onSubmit={submit} busy={mutation.isPending}
    actionLabel={t(deletion?'delete':doctor.isActive?'deactivate':'reactivate')} cancelLabel={t('cancel')} closeLabel={t('close')} danger={deletion||doctor.isActive} smallActions>
    <p>{deletion?kind==='education'?`${record.degree}, ${record.universityName}.`:`${record.position} · ${record.organizationName}.`:t(doctor.isActive?'deactivateBody':'reactivateBody')}</p>
    {!deletion&&doctor.isActive&&doctor.weeklyHours>0&&<div className="directory-alert"><DirectoryIcon name="warning"/><div><strong>{doctor.weeklyHours} {t('weeklyStay')}</strong><p>{t('weeklyHint')}</p></div></div>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
