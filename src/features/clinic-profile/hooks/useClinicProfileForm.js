import { useEffect, useMemo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createClinicProfileSchema } from '../schema/clinicProfileSchema'
import { maxLogoBytes } from '../constants/clinicProfile'
import useClinicProfileMutation from './useClinicProfileMutation'

export default function useClinicProfileForm({ profile, copy, onSuccess, showErrors,setup=false }) {
  const schema = useMemo(() => createClinicProfileSchema(copy,setup), [copy,setup])
  const form = useForm({
    resolver: zodResolver(schema), mode: 'onSubmit', reValidateMode: 'onChange',
    defaultValues: { name: showErrors ? '' : profile.name, status: profile.status, phone: showErrors ? '+20 2 55' : profile.phone,branchName:'',branchPhone:'',branchAddress:'' },
  })
  const { trigger } = form
  useEffect(() => { if (showErrors) void trigger() }, [showErrors, trigger])
  const [logo, setLogo] = useState(profile.logo)
  const [logoError, setLogoError] = useState('')
  const [readingLogo, setReadingLogo] = useState(false)
  const selection = useRef(0)
  useEffect(() => () => { selection.current += 1 }, [])
  const mutation = useClinicProfileMutation(onSuccess, form.setError,setup)
  async function chooseLogo(file) {
    if (!file) return
    const request = ++selection.current
    setLogoError('')
    if (!['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'].includes(file.type)) {
      setReadingLogo(false); setLogoError(copy.logoTypeError); return
    }
    if (file.size >= maxLogoBytes) { setReadingLogo(false); setLogoError(copy.logoSizeError); return }
    setReadingLogo(true)
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = reject
        reader.readAsDataURL(file)
      })
      await new Promise((resolve, reject) => {
        const image = new Image()
        image.onload = resolve; image.onerror = reject; image.src = dataUrl
      })
      if (request === selection.current) setLogo({ name: file.name, dataUrl })
    } catch { if (request === selection.current) setLogoError(copy.logoReadError) }
    finally { if (request === selection.current) setReadingLogo(false) }
  }
  function removeLogo() {
    selection.current += 1; setLogo(null); setLogoError(''); setReadingLogo(false)
  }
  const submit = form.handleSubmit(values => {
    if (!readingLogo && !logoError) mutation.mutate({ values, logo })
  })
  return { form, logo, logoError, readingLogo, chooseLogo, removeLogo, submit, mutation }
}
