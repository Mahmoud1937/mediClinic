import { updateClinicDirectory } from '../../../shared/services/clinicDirectoryService'
import { PERMISSIONS } from '../../auth/constants/permissionCodes'
import AppError from '../../../shared/utils/AppError'
import {createSpecialtySchema,specialtySelectionSchema} from '../schema/specialtySchema'
import {isSpecialtyAdded} from '../constants/specialtyCatalog'
import {specialtyText} from '../constants/specialtiesCopy'
import i18n from '../../../localization/i18n'

export async function addClinicSpecialties(values){
  const input=specialtySelectionSchema(specialtyText(i18n.language.startsWith('ar'))).parse(values)
  return updateClinicDirectory(PERMISSIONS.specialtiesUpdate,directory=>{
    const chosen=[...new Set(input.specialtyIds)].map(id=>directory.specialties.find(item=>item.id===id))
    if(chosen.some(item=>!item))throw new AppError('recordMissing')
    if(chosen.some(isSpecialtyAdded))throw new AppError('specialtyDuplicate',{specialtyIds:'specialtyDuplicate'})
    for(const item of chosen){item.isAdded=true;item.isEnabled=input.isEnabled}
    return chosen
  })
}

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
    specialty.isAdded=true
    specialty.isEnabled=values.isEnabled
    return specialty
  })
}
