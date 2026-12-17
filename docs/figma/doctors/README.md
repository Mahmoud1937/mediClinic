# Doctors and Specialties

Source: Figma section Clinic Admin / Doctors, node 599:33328. The section includes both doctors and the specialty catalog.

Routes: /clinic/doctors, /clinic/doctors/new, /clinic/doctors/layla-haddad, /clinic/doctors/layla-haddad/education, /clinic/doctors/layla-haddad/experience, /clinic/specialties. Other doctor IDs come from the list and new-profile flow. Search, specialty/branch/status filters, column sorting, profile creation/edit, activation, education/experience CRUD, and specialty enable/disable are interactive.

Preview list states: ?state=empty, ?state=no-matches. On /clinic/doctors/new, ?state=no-users or ?state=no-specialties exposes the prerequisite dialogs; ?state=errors triggers validation. Specialty filtering uses ?specialty=card (or another catalog ID). Saved/deleted/activation states appear after their corresponding actions.

Features follow pages/components/hooks/services/schema/constants. Both features share a clinic-scoped directory query and local storage adapter, so specialty changes are immediately reflected in doctor forms. Service writes revalidate eligibility, enabled specialties, immutable doctor-user identity, unique licence numbers and record existence. Disabling a specialty preserves existing doctors; deactivating a doctor preserves education, experience, user account, schedules and history. No API or database integration exists yet.

The user/account and schedule/visit-type/pricing modules are outside this section and are not implemented by this change. Related buttons display the existing account summary or an empty-record dialog rather than inventing those modules. Other modules retain their independent fixture data; these doctor fixtures do not migrate Appointments. Catalog service counts are design fixtures.

Original SVG assets were reused by exact filename where already available, otherwise downloaded from Figma. Icon root dimensions are preserved. Existing shared sidebar/top-bar structure remains the project version. No browser test suite was added at the user's request; lint/build are the final checks.
