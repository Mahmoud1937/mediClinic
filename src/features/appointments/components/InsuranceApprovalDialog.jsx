import {useForm,useWatch} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import AppointmentModal from './AppointmentModal'
import InsuranceFields from './InsuranceFields'
import {insuranceDetails} from '../constants/bookingOptions'
import {createInsuranceSchema} from '../schema/appointmentSchema'
import useAppointmentMutations from '../hooks/useAppointmentMutations'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function InsuranceApprovalDialog({appointment,arabic,onClose}) {
  const t=(en,ar)=>arabic?ar:en,details=insuranceDetails(appointment)
  const form=useForm({resolver:zodResolver(createInsuranceSchema()),defaultValues:{insuranceCompany:details.company,insuranceApproval:details.approval}})
  const approval=useWatch({control:form.control,name:'insuranceApproval'})
  const {insuranceMutation}=useAppointmentMutations({setError:form.setError,onSuccess:onClose})
  return <AppointmentModal title={t('Insurance approval','موافقة التأمين')} subtitle={t(`For ${details.company}. This doesn’t change the appointment status.`,`لشركة ${details.company}. لا يغير ذلك حالة الموعد.`)} onClose={onClose} onSubmit={form.handleSubmit(values=>insuranceMutation.mutate({id:appointment.id,values}))} actionLabel={t('Save','حفظ')} arabic={arabic} busy={insuranceMutation.isPending} error={insuranceMutation.isError?getErrorMessage(insuranceMutation.error):''}>
    <InsuranceFields form={form} approval={approval} arabic={arabic} company={false}/>
  </AppointmentModal>
}
