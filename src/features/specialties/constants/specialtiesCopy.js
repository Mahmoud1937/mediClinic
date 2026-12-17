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
export function specialtyText(arabic){return key=>specialtiesCopy[key]?.[arabic?1:0]??key}
