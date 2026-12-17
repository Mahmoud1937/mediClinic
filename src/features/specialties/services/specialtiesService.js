import { updateClinicDirectory } from '../../../shared/services/clinicDirectoryService'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import AppError from '../../../shared/utils/AppError'

export async function setSpecialtyEnabled({specialtyId,isEnabled}) {
  return updateClinicDirectory(PERMISSIONS.specialtiesUpdate,directory=>{
    const specialty=directory.specialties.find(item=>item.id===specialtyId)
    if(!specialty||typeof isEnabled!=='boolean')throw new AppError('recordMissing')
    specialty.isEnabled=isEnabled
    return specialty
  })
}
