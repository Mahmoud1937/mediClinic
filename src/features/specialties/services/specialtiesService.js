import { updateClinicDirectory } from '../../../shared/services/clinicDirectoryService'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import AppError from '../../../shared/utils/AppError'
import {createSpecialtySchema} from '../schema/specialtySchema'
import {specialtyText} from '../constants/specialtiesCopy'
import i18n from '../../../localization/i18n'

export async function setSpecialtyEnabled(values) {
  const input=createSpecialtySchema(specialtyText(i18n.language.startsWith('ar'))).parse(values)
  if(typeof values.isEnabled!=='boolean')throw new AppError('recordMissing')
  return updateClinicDirectory(PERMISSIONS.specialtiesUpdate,directory=>{
    if(input.isNew){
      const existing=directory.specialties.find(item=>item.name.trim().toLowerCase()===input.name.toLowerCase()||input.nameAr&&item.nameAr===input.nameAr)
      if(existing){if(existing.isEnabled)throw new AppError('specialtyDuplicate',{name:'specialtyDuplicate'});existing.isEnabled=true;return existing}
      let code=input.code.toUpperCase()
      if(code&&directory.specialties.some(item=>item.code?.toUpperCase()===code))throw new AppError('specialtyCodeDuplicate',{code:'specialtyCodeDuplicate'})
      if(!code){const stem=input.name.replace(/[^a-z0-9 ]/gi,'').trim().split(/\s+/)[0]?.slice(0,6).toUpperCase()||'SPEC';code=stem;let suffix=2;while(directory.specialties.some(item=>item.code?.toUpperCase()===code))code=stem+suffix++}
      const specialty={id:crypto.randomUUID(),name:input.name,nameAr:input.nameAr,code,isEnabled:true,serviceCount:0}
      directory.specialties.push(specialty);return specialty
    }
    const specialty=directory.specialties.find(item=>item.id===input.specialtyId)
    if(!specialty)throw new AppError('recordMissing')
    specialty.isEnabled=values.isEnabled
    return specialty
  })
}
