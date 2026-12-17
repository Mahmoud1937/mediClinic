export const setupSteps = [
  { id: 'profile', title: 'Clinic profile', titleAr: 'ملف العيادة', description: 'Name, public URL slug, phone and logo.', descriptionAr: 'الاسم والرابط العام ورقم الهاتف والشعار.', requires: [] },
  { id: 'branch', title: 'First branch', titleAr: 'الفرع الأول', description: 'At least one active branch. Manager can be assigned later.', descriptionAr: 'فرع نشط واحد على الأقل. يمكن تعيين المدير لاحقًا.', requires: ['profile'] },
  { id: 'hours', title: 'Branch working hours', titleAr: 'ساعات عمل الفرع', description: 'Weekly opening hours. Split shifts allowed, no overlaps.', descriptionAr: 'ساعات العمل الأسبوعية مع إمكانية تقسيم الورديات دون تداخل.', requires: ['branch'] },
  { id: 'specialties', title: 'Specialties', titleAr: 'التخصصات', description: 'Pick from the global catalog. Needed before doctor profiles.', descriptionAr: 'اختر من دليل التخصصات قبل إعداد ملفات الأطباء.', requires: ['profile'] },
  { id: 'roles', title: 'Roles and permissions', titleAr: 'الأدوار والصلاحيات', description: 'Clinic-defined roles mapped to the global permission catalog.', descriptionAr: 'أدوار تحددها العيادة مرتبطة بدليل الصلاحيات العام.', requires: ['profile'] },
  { id: 'staff', title: 'Staff and branch assignments', titleAr: 'الموظفون وتوزيعهم على الفروع', description: 'Assign staff to their branches and roles.', descriptionAr: 'تعيين الموظفين للفروع والأدوار.', requires: ['roles', 'branch'] },
  { id: 'doctors', title: 'Doctor profiles and schedules', titleAr: 'ملفات الأطباء وجداولهم', description: 'Set up doctor profiles and their schedules.', descriptionAr: 'إعداد ملفات الأطباء وجداول العمل.', requires: ['staff', 'specialties', 'hours'] },
  { id: 'visits', title: 'Visit types', titleAr: 'أنواع الزيارات', description: 'Examination, Consultation and Follow-up defaults.', descriptionAr: 'الإعدادات الافتراضية للكشف والاستشارة والمتابعة.', requires: ['profile'] },
  { id: 'services', title: 'Services and prices', titleAr: 'الخدمات والأسعار', description: 'Billable services with effective-dated prices.', descriptionAr: 'الخدمات القابلة للفوترة والأسعار حسب تاريخ السريان.', requires: ['specialties', 'branch'] },
  { id: 'booking', title: 'Online booking and late arrivals', titleAr: 'الحجز الإلكتروني والتأخر', description: 'Configure online booking and late arrivals.', descriptionAr: 'إعداد الحجز الإلكتروني وسياسة التأخر.', requires: ['doctors', 'visits'] },
]

export const setupPresets = {
  new: [],
  progress: ['profile', 'branch', 'hours', 'specialties'],
  running: ['profile', 'branch', 'hours', 'specialties', 'roles', 'staff'],
}

export function getSetupState(steps, completedIds) {
  let nextAssigned = false
  return steps.map(step => {
    const missing = step.requires.filter(id => !completedIds.includes(id))
    const state = completedIds.includes(step.id) ? 'done' : missing.length ? 'locked' : nextAssigned ? 'ready' : 'next'
    if (state === 'next') nextAssigned = true
    return { ...step, missing, state }
  })
}
