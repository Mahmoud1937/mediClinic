import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createDoctorSchema, createEducationSchema, createExperienceSchema } from '../schema/doctorSchema'
import { saveDoctor, saveDoctorRecord } from '../services/doctorsService'
import useDoctorMutation from './useDoctorMutation'
import {userSchema} from '../../staff/schema/staffSchema'
import {createDoctorAccount} from '../services/doctorsService'

export default function useDoctorForm({kind='profile',doctor,record,t,onSuccess,previewErrors=false}) {
  const editing=!!doctor
  const defaults=kind==='profile'?{
    name:'',email:'',phone:'',roleId:'doctor',branches:[],password:'',confirmPassword:'',
    userId:doctor?.userId??'',specialtyId:doctor?.specialtyId??'',clinicalRank:doctor?.clinicalRank??'Specialist',
    academicTitle:doctor?.academicTitle??'',licenseNumber:doctor?.licenseNumber??'',bio:doctor?.bio??'',
  }:kind==='education'?{degree:'',universityName:'',facultyName:'',graduationYear:'',country:'',...record}:
    {position:'',organizationName:'',fromYear:'',toYear:'',isCurrent:false,description:'',...record}
  const schema=kind==='profile'?(editing?createDoctorSchema(t,true):userSchema(t)):kind==='education'?createEducationSchema(t):createExperienceSchema(t)
  const form=useForm({resolver:zodResolver(schema),defaultValues:defaults})
  const values=useWatch({control:form.control})
  const mutation=useDoctorMutation(kind==='profile'?(editing?saveDoctor:createDoctorAccount):saveDoctorRecord,{setError:form.setError,onSuccess})
  const {trigger}=form
  useEffect(()=>{if(previewErrors)void trigger()},[previewErrors,trigger])
  return {form,values,mutation,submit:form.handleSubmit(data=>{
    if(mutation.isPending)return
    mutation.mutate(kind==='profile'?{id:doctor?.id,values:data}:{doctorId:doctor.id,kind,id:record?.id,values:data})
  })}
}
