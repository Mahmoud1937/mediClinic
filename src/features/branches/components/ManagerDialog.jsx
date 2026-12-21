import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {managerSchema} from '../schema/branchSchema'
import {managerCandidates,userDisplay} from '../constants/branchesData'
import {roleFor} from '../../staff/constants/staffData'
import useBranchMutation from '../hooks/useBranchMutation'
import {setManager} from '../services/branchesService'

export default function ManagerDialog({directory,branch,arabic,t,onClose,onSaved}){
  const candidates=managerCandidates(directory,branch)
  const form=useForm({resolver:zodResolver(managerSchema(t)),defaultValues:{managerId:branch.managerId??candidates[0]?.id??''}})
  const mutation=useBranchMutation(setManager,{setError:form.setError,onSuccess:onSaved})
  const submit=form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate({branchId:branch.id,...values})})
  return <DirectoryDialog title={t('managerDialog',{name:branch.name})} width={560} onClose={onClose} onSubmit={submit} actionLabel={candidates.length?mutation.isPending?t('saving'):t('save'):undefined} cancelLabel={candidates.length?t('cancel'):t('close')} closeLabel={t('close')} busy={mutation.isPending}>
    <p>{t('managerDialogHint')}</p>
    {candidates.length?<DirectoryField control={form.control} name="managerId" label={t('managerTitle')} hint={t('managerOnly')}
      options={candidates.map(user=>({value:user.id,label:userDisplay(user,arabic)+' · '+(roleFor(directory,user)?.name??user.role)}))}/>:<div className="directory-alert"><p>{t('noManagerCandidates')}</p></div>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
