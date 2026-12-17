export const clinicProfileKey = ['clinic-profile']
export const clinicProfileStorageKey = 'clinic-profile-preview-v1'
export const maxLogoBytes = 400 * 1024
export const initialClinicProfile = {
  id: 'clinic-al-noor', name: 'Al Noor Medical Group', slug: 'al-noor',
  phone: '+20 2 5550 1100', logo: null, status: 'Active', activeBranches: 3,
  history: [
    { id: 'change-phone', fields: ['phone'], actor: 'Rana Adel', initials: 'RA', at: '2026-12-10T14:20:00', kind: 'updated' },
    { id: 'change-name', fields: ['name'], actor: 'Rana Adel', initials: 'RA', at: '2025-01-08T11:02:00', kind: 'updated' },
    { id: 'created', fields: [], actor: 'System', initials: 'SY', at: '2025-01-08T10:55:00', kind: 'created' },
  ],
}
export const statusDetails = {
  Active: { tone: 'good', label: 'Active', labelAr: 'نشطة', dot: 'goodDot' },
  Suspended: { tone: 'warn', label: 'Suspended', labelAr: 'موقوفة', dot: 'warnDot', icon: 'warn',
    description: 'Which operations stay available while Suspended is not defined yet.',
    descriptionAr: 'لم تُحدد بعد العمليات المتاحة أثناء إيقاف العيادة.' },
  Closed: { tone: 'crit', label: 'Closed', labelAr: 'مغلقة', dot: 'critDot', icon: 'critical',
    description: 'Closed keeps historical data but blocks normal clinic operations.',
    descriptionAr: 'يحتفظ الإغلاق بالسجلات السابقة ويوقف العمليات المعتادة للعيادة.' },
}
export function profileName(profile, arabic) {
  return arabic && profile.name === initialClinicProfile.name ? 'مجموعة النور الطبية' : profile.name
}
