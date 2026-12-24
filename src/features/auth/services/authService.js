import AppError from '../../../shared/utils/AppError'
import { clearSession } from '../utils/authSession'
import { previewPermissions } from '../constants/permissionCodes'
import { exampleEmail } from '../constants/authCopy'

let resetChallenge = null
let updatedPassword = null
// Preview adapter only. No backend endpoints or delivery contracts have been provided.
async function previewAccount() {
  if (import.meta.env.DEV || import.meta.env.VITE_ENABLE_PREVIEW === 'true') return (await import('../constants/testCredentials')).testCredentials
  throw new AppError('previewDisabled')
}
export async function login(values) {
  const account = await previewAccount()
  const password = updatedPassword ?? account.password
  if (![account.email, exampleEmail].includes(values.email.toLowerCase())) {
    if(!(import.meta.env.DEV || import.meta.env.VITE_ENABLE_PREVIEW === 'true'))throw new AppError('previewDisabled')
    const {staffPreviewAccounts}=await import('../constants/staffPreviewAccounts')
    const staff=staffPreviewAccounts.find(item=>item.email===values.email.toLowerCase()&&item.password===values.password)
    if(!staff)throw new AppError('credentials')
    const {password: previewPassword,...user}=staff
    void previewPassword
    const {isAccountDeactivated}=await import('../../../shared/services/clinicDirectoryService')
    if(isAccountDeactivated('clinic-al-noor',user.id))throw new AppError('deactivated')
    return {mode:'preview',expiresAt:Date.now()+(values.remember?7*24:8)*60*60*1000,user:{...user,clinicId:'clinic-al-noor'}}
  }
  if(values.password!==password)throw new AppError('credentials')
  return {
    mode: 'preview', expiresAt: Date.now() + (values.remember ? 7 * 24 : 8) * 60 * 60 * 1000,
    user: { id: 'preview-clinic-admin', clinicId: 'clinic-al-noor', name: 'Rana Adel', role: 'ClinicAdmin', email: values.email, permissions: [...previewPermissions] },
  }
}
export async function requestPasswordReset({ email }) {
  const account = await previewAccount()
  const selfService = [account.email, exampleEmail].includes(email.toLowerCase())
  resetChallenge = selfService ? { email, expiresAt: Date.now() + 15 * 60 * 1000 } : null
  return { selfService }
}
export async function resetPassword(values) {
  await previewAccount()
  if (!resetChallenge || resetChallenge.expiresAt <= Date.now() || values.resetCode !== '482917') throw new AppError('resetCode', { resetCode: 'resetCode' })
  updatedPassword = values.newPassword
  resetChallenge = null
  clearSession()
}
export async function logout() { clearSession() }
