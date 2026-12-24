export const visitTypesKey = ['visit-types']
export const visitTypesStorageKey = 'clinic-visit-types-preview-v1'

export const visitTypes = [
  { id: 'Examination', label: 'Examination', icon: 'examination' },
  { id: 'Consultation', label: 'Consultation', icon: 'consultation', daysLabel: 'Valid for', daysField: 'Consultation valid for (days) (optional)', daysHint: 'Counted from the source examination.' },
  { id: 'FollowUp', label: 'Follow-up', icon: 'followUp', daysLabel: 'Follow-up in', daysField: 'Follow-up in (days) (optional)', daysHint: 'A scheduling recommendation, not an expiry rule.' },
]

export const visitType = id => visitTypes.find(type => type.id === id)
export const formatPrice = price => price === 0 ? 'Free' : String(price)
export const formatDays = days => days == null ? '—' : `${days} days`
