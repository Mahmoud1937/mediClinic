export const specialtiesCopy={
  title:['Specialties','التخصصات'],subtitle:['Turn on the specialties your clinic offers. Doctor profiles, services and public discovery only use enabled specialties.','فعّل تخصصات عيادتك لاستخدامها في ملفات الأطباء والخدمات وظهور العيادة للعامة.'],
  enable:['Enable','تفعيل'],disable:['Disable','إيقاف'],enableTitle:['Enable specialty','تفعيل تخصص'],disableTitle:['Disable specialty?','إيقاف التخصص؟'],
  enabled:['Enabled','مفعّل'],notEnabled:['Not enabled','غير مفعّل'],services:['Services','الخدمات'],withoutDoctor:['Enabled without a doctor','مفعّل بدون طبيب'],
  everyHasDoctor:['Every enabled specialty has a doctor','لكل تخصص مفعّل طبيب'],acrossEnabled:['Across enabled specialties','في التخصصات المفعّلة'],
  inCatalog:['in the catalog','في الدليل'],search:['Search specialty name or code','ابحث باسم التخصص أو رمزه'],all:['All in catalog','كل التخصصات'],
  specialty:['Specialty','التخصص'],code:['Code','الرمز'],doctors:['Doctors','الأطباء'],status:['Status','الحالة'],actions:['Actions','الإجراءات'],
  hint:['The catalog is managed by Clinic. You can enable or disable specialties, but not rename or add them.','يُدار الدليل بواسطة النظام. يمكنك تفعيل التخصصات أو إيقافها، ولا يمكن تغيير أسمائها أو إضافة تخصصات.'],
  enableBody:['Choose from the Clinic catalog. It becomes available for doctor profiles, services and public discovery.','اختر تخصصًا من دليل النظام ليصبح متاحًا لملفات الأطباء والخدمات والظهور للعامة.'],
  disableBody:["It won't be offered for new doctor profiles or public discovery. Existing records keep it.",'لن يتاح لملفات الأطباء الجديدة أو الظهور للعامة. تحتفظ السجلات السابقة به.'],
  doctorsStay:['active doctors use this specialty.','أطباء نشطون يستخدمون هذا التخصص.'],profilesStay:['Their profiles stay as they are.','تظل ملفاتهم كما هي.'],
  noDisabled:['Every catalog specialty is already enabled.','كل تخصصات الدليل مفعّلة بالفعل.'],choose:['Choose a specialty.','اختر تخصصًا.'],
  saved:['Specialty updated.','تم تحديث التخصص.'],cancel:['Cancel','إلغاء'],close:['Close','إغلاق'],saving:['Saving…','جارٍ الحفظ…'],noMatches:['No matches','لا توجد نتائج'],
}
Object.assign(specialtiesCopy,{"subtitle":["The specialties your clinic offers. Doctors, services and online booking use this list.","تخصصات العيادة التي يستخدمها الأطباء والخدمات والحجز الإلكتروني."],"enableTitle":["Add specialty","إضافة تخصص"],"disable":["Remove","إزالة"],"enabled":["Specialties","التخصصات"],"withoutDoctor":["Without a doctor","بدون طبيب"],"offered":["Offered by your clinic","تقدمها العيادة"],"servicesHint":["Linked to a specialty or general","مرتبطة بتخصص أو عامة"],"withoutHint":["Can’t be booked until a doctor has it","لا يمكن الحجز حتى يرتبط بها طبيب"],"search":["Search specialties","البحث في التخصصات"],"disableBody":["It won’t be offered for new doctors, services or online booking. Doctors and services that already have it keep it. You can add it again any time.","لن يتاح للأطباء أو الخدمات أو الحجوزات الجديدة. تبقى ارتباطات الأطباء والخدمات السابقة، ويمكن إضافته مجددًا في أي وقت."],"doctorStays":["active doctor uses this specialty.","طبيب نشط يستخدم هذا التخصص."],"doctorsStay":["active doctors use this specialty.","أطباء نشطون يستخدمون هذا التخصص."],"save":["Save","حفظ"],"new":["New","جديد"],"clear":["Clear selection","مسح الاختيار"],"startTyping":["Start typing to see suggestions.","ابدأ الكتابة لعرض الاقتراحات."],"addNew":["Add as a new specialty","إضافة كتخصص جديد"],"addNewHint":["Use your own name if it isn’t listed","استخدم اسمًا جديدًا إذا لم يكن موجودًا"],"nameEnglish":["Name in English","الاسم بالإنجليزية"],"nameArabic":["Name in Arabic (optional)","الاسم بالعربية (اختياري)"],"shortCode":["Short code (optional)","الكود المختصر (اختياري)"],"codeHint":["Shown on lists. We make one from the name if you leave it empty.","يظهر في القوائم. يُنشأ من الاسم إذا تركته فارغًا."],"codeError":["Use English letters, numbers or hyphens.","استخدم حروفًا إنجليزية أو أرقامًا أو شرطة."],"required":["Enter the specialty name.","أدخل اسم التخصص."],"configuration":["Configuration","الإعدادات"],"addedToast":["is added.","تمت إضافته."],"removedToast":["is removed.","تمت إزالته."]})
const desktopCopy={
  title:'Clinic specialties',subtitle:'The specialties your clinic offers. New doctors and services can only use active ones.',
  enableTitle:'Add specialty',enabled:'Active specialties',active:'Active',inactive:'Inactive',all:'All',enable:'Activate',disable:'Deactivate',save:'Add',
  activeHint:'inactive',specialties:'Specialties',selectionHint:"You can choose more than one. The ones you already added aren’t shown.",
  activeHelp:'New doctors and services can use them right away. Turn this off to activate them later.',
  choose:'Choose at least one specialty.',noResults:'No specialties match your search.',noDisabled:'All specialties in the system have already been added.',
  disableBody:"It won’t be offered for new doctors or services. Doctors and services that already have it keep it. You can activate it again any time.",
  emptyTitle:'No specialties yet',emptyHint:'Add your first specialty from the ones in the system, so you can create doctor profiles.',
  noMatches:'No matches',noMatchesHint:'Nothing matches these filters.',clearFilters:'Clear filters',clearSearch:'Clear search',
  noneActive:'No active specialties yet.',noneActiveHint:'Activate at least one, so you can create doctor profiles.',
  addedToast:'added.',deactivatedToast:'deactivated.',activatedToast:'activated.',
  activateBody:'New doctors and services can use this specialty again.',searchLabel:'Search',
  lockedTitle:'This page is locked',lockedHint:'Complete Clinic profile first. Setup steps unlock in order, the same as the setup card on the dashboard.',
  goProfile:'Go to Clinic profile',dashboard:'Back to dashboard',loading:'Loading…',remove:'Remove',
}
for(const [key,value] of Object.entries(desktopCopy))specialtiesCopy[key]=[value,specialtiesCopy[key]?.[1]??value]
export function specialtyText(arabic){return key=>specialtiesCopy[key]?.[arabic?1:0]??key}
