export const onlineBookingKey = ['online-booking-settings']
export const onlineBookingStorageKey = 'clinic-online-booking-preview-v1'
export const maxWindowDays = 365
export const maxLeadMinutes = 10080

export const onlineBookingDefaults = { isEnabled: false, requiresApproval: true, allowsNewPatients: true, windowDays: 30, leadMinutes: 60 }

export function formatLead(minutes) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (!hours) return `${rest} min`
  return rest ? `${hours} h ${rest} min` : `${hours} h`
}

export const formatDays = days => `${days} ${days === 1 ? 'day' : 'days'}`

export const summarize = entry => [
  `Online booking ${entry.isEnabled ? 'on' : 'off'}`,
  entry.requiresApproval ? 'approval required' : 'no approval needed',
  entry.allowsNewPatients ? 'new patients allowed' : 'registered patients only',
  `${formatDays(entry.windowDays)} ahead`,
  `${formatLead(entry.leadMinutes)} notice`,
].join(', ')
