// Older directory records used isEnabled for both membership and availability.
export const isSpecialtyAdded=specialty=>specialty.isAdded??specialty.isEnabled
