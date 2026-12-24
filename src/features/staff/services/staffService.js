import {updateClinicDirectory,directoryHistory,requireDirectoryPermission} from '../../../shared/services/clinicDirectoryService'
import {PERMISSIONS} from '../../auth/constants/permissionCodes'
import {getSessionSnapshot} from '../../auth/utils/authSession'
import AppError from '../../../shared/utils/AppError'
import {roleFor} from '../constants/staffData'
import {permissionCatalog} from '../constants/permissionCatalog'
import {userSchema,passwordSchema,roleSchema} from '../schema/staffSchema'
import {staffText} from '../constants/staffCopy'
import i18n from '../../../localization/i18n'

const t=key=>staffText(i18n.language.startsWith('ar'))(key)
function fail(code,field){throw new AppError(code,field?{[field]:code}:{})}
function findUser(directory,id){const user=directory.users.find(item=>item.id===id);if(!user)fail('recordMissing');return user}
function findRole(directory,id){const role=directory.roles.find(item=>item.id===id);if(!role)fail('recordMissing');return role}
function event(record,action){record.history??=[];record.history.unshift(directoryHistory(action))}
function checkEmail(directory,email,id){if(directory.users.some(user=>user.id!==id&&user.email.toLowerCase()===email.toLowerCase())||['msaad@gmail.com','mssad@gmail.com'].includes(email))fail('duplicateEmail','email')}
function validateRole(directory,id,previous){const role=findRole(directory,id);if(!role.isActive&&id!==previous)fail('inactiveRole','roleId');return role}
function validateBranches(directory,assigned){if(assigned.some(name=>!directory.branches.some(branch=>branch.name===name&&branch.isActive)))fail('inactiveBranch','branches')}
// Browser preview verifier only; raw passwords never enter persisted records or query data.
async function passwordVerifier(password){
  const salt=crypto.getRandomValues(new Uint8Array(16))
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits'])
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},key,256)
  return {algorithm:'PBKDF2-SHA256',iterations:600000,salt:Array.from(salt),hash:Array.from(new Uint8Array(bits))}
}
export async function saveUser({id,values,doctorProfile=false}){
  if(doctorProfile){requireDirectoryPermission(PERMISSIONS.doctorsCreate);if(id||values.roleId!=='doctor')throw new AppError('forbidden')}
  const input=userSchema(t,!!id).parse(values)
  const verifier=id?null:await passwordVerifier(input.password)
  return updateClinicDirectory(id?PERMISSIONS.usersUpdate:PERMISSIONS.usersCreate,directory=>{
    if(doctorProfile)requireDirectoryPermission(PERMISSIONS.doctorsCreate)
    const user=id?findUser(directory,id):null
    checkEmail(directory,input.email,id)
    const role=validateRole(directory,input.roleId,user?.roleId)
    if(user?.roleId==='doctor'&&role.id!=='doctor'&&directory.doctors.some(doctor=>doctor.userId===id))fail('doctorRoleLinked','roleId')
    if(user&&directory.branches.some(branch=>branch.managerId===id)&&role.id!=='branch-manager')fail('branchManagerRole','roleId')
    const fields={name:input.name,email:input.email,phone:input.phone,roleId:role.id,role:role.name}
    if(user){Object.assign(user,fields,{nameAr:input.name===user.name?user.nameAr:input.name});event(user,'updated');return user}
    validateBranches(directory,input.branches)
    const createdAt=new Date().toISOString()
    const account={...fields,id:crypto.randomUUID(),nameAr:input.name,isActive:true,branches:input.branches,createdAt,branchDates:Object.fromEntries(input.branches.map(branch=>[branch,createdAt])),history:[],passwordVerifier:verifier}
    if(role.id==='doctor'){
      if(!directory.specialties.some(item=>item.id===input.specialtyId&&item.isEnabled))fail('specialtyDisabled','specialtyId')
      if(input.licenseNumber&&directory.doctors.some(item=>item.licenseNumber.toLowerCase()===input.licenseNumber.toLowerCase()))fail('duplicateLicense','licenseNumber')
      directory.doctors.push({id:crypto.randomUUID(),userId:account.id,specialtyId:input.specialtyId,clinicalRank:input.clinicalRank,academicTitle:input.academicTitle,licenseNumber:input.licenseNumber,bio:input.bio,isActive:true,weeklyHours:0,education:[],experience:[],history:[directoryHistory('created')]})
    }
    event(account,'created');directory.users.push(account);return account
  })
}
export function setUserActive({id,isActive}){return updateClinicDirectory(PERMISSIONS.usersDeactivate,directory=>{
  const user=findUser(directory,id)
  if(id===getSessionSnapshot()?.user.id)fail('selfDeactivate')
  if(!isActive&&directory.branches.some(branch=>branch.managerId===id))fail('branchManagerActive')
  if(user.isActive!==isActive){user.isActive=isActive;event(user,isActive?'reactivated':'deactivated')}
  return user
})}
export function assignBranch({id,branch,assigned}){return updateClinicDirectory(PERMISSIONS.staffAssign,directory=>{
  const user=findUser(directory,id),record=directory.branches.find(item=>item.name===branch)
  if(!record?.isActive)fail('inactiveBranch')
  if(!assigned&&record.managerId===id)fail('branchManagerAssignment')
  user.branchDates??={}
  if(assigned&&!user.branches.includes(branch)){user.branches.push(branch);user.branchDates[branch]=new Date().toISOString();event(user,'Assigned to '+branch)}
  if(!assigned&&user.branches.includes(branch)){user.branches=user.branches.filter(value=>value!==branch);delete user.branchDates[branch];event(user,'Removed from '+branch)}
  return user
})}
export async function resetUserPassword({id,values}){
  const input=passwordSchema(t).parse(values),verifier=await passwordVerifier(input.password)
  return updateClinicDirectory(PERMISSIONS.usersUpdate,directory=>{const user=findUser(directory,id);user.passwordVerifier=verifier;event(user,'passwordReset');return user})
}
export function saveRole({id,values}){const input=roleSchema(t).parse(values);return updateClinicDirectory(PERMISSIONS.rolesManage,directory=>{
  if(directory.roles.some(role=>role.id!==id&&role.code===input.code))fail('duplicateRoleCode','code')
  if(directory.roles.some(role=>role.id!==id&&role.name.toLowerCase()===input.name.toLowerCase()))fail('duplicateRoleName','name')
  const role=id?findRole(directory,id):{id:crypto.randomUUID(),isActive:true,permissions:[],history:[]}
  Object.assign(role,input);event(role,id?'updated':'created');if(!id)directory.roles.push(role)
  for(const user of directory.users.filter(user=>user.roleId===id))user.role=role.name
  return role
})}
export function setRoleActive({id,isActive}){return updateClinicDirectory(PERMISSIONS.rolesManage,directory=>{
  const role=findRole(directory,id)
  if(role.id==='clinic-admin'&&!isActive)fail('protectedAdminRole')
  role.isActive=isActive;event(role,isActive?'reactivated':'deactivated');return role
})}
export function saveRolePermissions({id,permissions}){return updateClinicDirectory(PERMISSIONS.rolesManage,directory=>{
  const role=findRole(directory,id)
  if(role.id==='clinic-admin'&&!permissionCatalog.every(code=>permissions.includes(code)))fail('protectedAdminRole')
  if(!Array.isArray(permissions)||permissions.some(code=>!permissionCatalog.includes(code)))fail('invalidPermissions')
  role.permissions=[...new Set(permissions)];event(role,'permissionsSaved');return role
})}
export function effectivePermissions(directory,user){const role=roleFor(directory,user);return user.isActive&&role?.isActive?role.permissions:[]}
