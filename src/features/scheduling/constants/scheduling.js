export const schedulingKey = ['scheduling-settings']
export const schedulingStorageKey = 'clinic-scheduling-preview-v1'
export const maxGraceMinutes = 1440

export const latePolicies = [
  { value: 'KeepPriority', title: 'Keep priority', description: 'They keep their place in the queue.' },
  { value: 'FitInWhenAvailable', title: 'Fit in when available', description: 'They are seen when a gap opens, after patients who arrived on time.' },
  { value: 'Reschedule', title: 'Reschedule', description: 'They are rebooked instead of checked in.' },
]

export const policyTitle = value => latePolicies.find(policy => policy.value === value)?.title ?? value
