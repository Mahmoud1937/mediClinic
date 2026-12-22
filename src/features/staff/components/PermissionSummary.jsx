import {useTranslation} from 'react-i18next'
import PermissionEditor from './PermissionEditor'
export default function PermissionSummary({permissions,t}){const {i18n}=useTranslation();return permissions.length?<PermissionEditor values={permissions} readOnly disabled arabic={i18n.language.startsWith('ar')} t={t}/>:<p className="directory-muted">{t('noPermissions')}</p>}
