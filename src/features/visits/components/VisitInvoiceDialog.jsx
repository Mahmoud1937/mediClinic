import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {z} from 'zod'
import DirectoryDialog from '../../../shared/components/DirectoryDialog'
import DirectoryField from '../../../shared/components/DirectoryField'
import useVisitMutation from '../hooks/useVisitMutation'
import {createVisitInvoice} from '../services/visitsService'
import getErrorMessage from '../../../shared/utils/getErrorMessage'

export default function VisitInvoiceDialog({visit,t,arabic,onClose,onSaved}){
  const form=useForm({resolver:zodResolver(z.object({total:z.string().refine(value=>value.trim()!==''&&Number.isFinite(Number(value))&&+value>=0,arabic?'أدخل مبلغًا صحيحًا.':'Enter a valid amount.')})),defaultValues:{total:'0'}})
  const mutation=useVisitMutation(createVisitInvoice,{setError:form.setError,onSuccess:onSaved})
  return <DirectoryDialog title={t('billing')} width={480} onClose={onClose} cancelLabel={t('close')} closeLabel={t('close')} busy={mutation.isPending}
    actionLabel={!visit.invoice?t('createInvoice'):undefined} onSubmit={form.handleSubmit(values=>{if(!mutation.isPending)mutation.mutate({id:visit.id,total:+values.total})})}>
    {visit.invoice?<dl className="visit-summary-grid"><div><dt>{t('billing')}</dt><dd>{visit.invoice.id}</dd></div><div><dt>{t('status')}</dt><dd>{t(visit.invoice.status)}{visit.invoice.paid?' · '+t('Paid'):''}</dd></div><div><dt>EGP</dt><dd>{visit.invoice.total}</dd></div></dl>:
      <><p>{t('billingHint')}</p><DirectoryField control={form.control} name="total" type="number" min="0" step="0.01" label={arabic?'الإجمالي (جنيه)':'Total (EGP)'}/></>}
    {mutation.isError&&<p className="directory-field-error" role="alert">{getErrorMessage(mutation.error)}</p>}
  </DirectoryDialog>
}
