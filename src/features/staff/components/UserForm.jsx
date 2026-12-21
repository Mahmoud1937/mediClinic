import {useForm,useWatch,Controller} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {Link} from 'react-router-dom'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import getErrorMessage from '../../../shared/utils/getErrorMessage'
import {clinicalRanks,academicTitles} from '../../../shared/constants/clinicDirectoryData'
import {userSchema} from '../schema/staffSchema'
import {saveUser} from '../services/staffService'
import useStaffMutation from '../hooks/useStaffMutation'

export default function UserForm({user,directory,t,onClose,onSaved}){
  const editing=!!user
  const form=useForm({resolver:zodResolver(userSchema(t,editing)),defaultValues:{name:user?.name??'',email:user?.email??'',phone:user?.phone??'',roleId:user?.roleId??'',branches:user?.branches??[],password:'',confirmPassword:'',specialtyId:'',clinicalRank:'Specialist',academicTitle:'',licenseNumber:'',bio:''}})
  const roleId=useWatch({control:form.control,name:'roleId'}),doctor=!editing&&roleId==='doctor'
  const mutation=useStaffMutation(saveUser,{onSuccess:onSaved,setError:form.setError})
  const field=(name,label,props={})=><DirectoryField control={form.control} name={name} label={t(label)} {...props}/>
  return <DirectoryDialog title={t(editing?'editUser':'createUser')} sheet={!editing} width={editing?720:560} onClose={onClose} onSubmit={form.handleSubmit(values=>mutation.mutate({id:user?.id,values}))} actionLabel={t('save')} cancelLabel={t('cancel')} closeLabel={t('close')} busy={mutation.isPending}>
    {!editing&&<h3 className="staff-overline">{t('accountDetails')}</h3>}
    {field('name','name',{autoComplete:'name',autoFocus:true})}
    <div className="directory-form-grid">{field('email','email',{type:'email',autoComplete:'email',hint:t('emailHint')})}{field('phone','phone',{type:'tel',autoComplete:'tel'})}</div>
    {field('roleId','role',{hint:t('roleHint'),options:[{value:'',label:t('chooseRole'),disabled:true},...directory.roles.filter(role=>role.isActive||role.id===user?.roleId).map(role=>({value:role.id,label:role.name,disabled:!role.isActive}))]})}
    {doctor&&<><hr/><h3 className="staff-overline">{t('doctorDetails')}</h3><p className="directory-muted">{t('doctorHint')}</p>
      <div className="directory-form-grid">{field('specialtyId','specialty',{hint:<>{t('specialtyHint')} <Link to="/clinic/specialties">{t('manageSpecialties')}</Link></>,options:[{value:'',label:t('chooseSpecialty'),disabled:true},...directory.specialties.filter(item=>item.isEnabled).map(item=>({value:item.id,label:item.name}))]})}{field('clinicalRank','clinicalRank',{options:clinicalRanks})}</div>
      <div className="directory-form-grid">{field('academicTitle','academicTitle',{options:[{value:'',label:t('none')},...academicTitles.map(value=>({value,label:value.replace(/([a-z])([A-Z])/g,'$1 $2')}))]})}{field('licenseNumber','license')}</div>{field('bio','bio',{textarea:true})}</>}
    {!editing&&<><hr/><h3 className="staff-overline">{t('passwordSection')}</h3><div className="directory-form-grid">{field('password','password',{type:'password',autoComplete:'new-password',hint:t('passwordHint')})}{field('confirmPassword','confirmPassword',{type:'password',autoComplete:'new-password'})}</div>
      <hr/><h3 className="staff-overline">{t('branchSection')}</h3><strong className="staff-label">{t('assignBranches')}</strong>
      <Controller control={form.control} name="branches" render={({field,fieldState})=><><div className="staff-branch-checkboxes">{directory.branches.map(branch=><label className="directory-checkbox" key={branch.name}><input type="checkbox" checked={field.value.includes(branch.name)} disabled={!branch.isActive} onChange={event=>field.onChange(event.target.checked?[...field.value,branch.name]:field.value.filter(value=>value!==branch.name))}/>{branch.name}{!branch.isActive&&` (${t('inactive')})`}</label>)}</div>{fieldState.error&&<p role="alert">{fieldState.error.message}</p>}</>}/>
      <p className="directory-muted">{t('branchHint')}</p></>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
