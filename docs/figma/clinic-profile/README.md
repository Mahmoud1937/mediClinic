# Clinic Profile
Source: [Clinic Admin / Clinic profile](https://www.figma.com/design/MgG2BQvIX7A3YXclxP3gdh/CLINIC-SYSTEM?node-id=513-25262).

## Routes
- /clinic/profile: profile, details, good-to-know card and change history.
- ?state=edit: edit dialog.
- ?state=errors: name and phone validation failures.
- ?state=suspended and ?state=closed: read-only clinic status previews.
- ?state=loading: reference skeleton.

These query parameters preview source states; they do not change the clinic's stored status.

## Structure
Feature: src/features/clinic-profile/{pages,components,hooks,services,schema,constants,styles}.
The implementation follows the admin-dashboard separation: query and mutation hooks call the service; the form uses React Hook Form and a Zod schema; components use the existing shared clinic layout, buttons, icons and avatars. Figma references and screenshots are documentation only, never application backgrounds. Assets are local SVGs; preserve their root dimensions.

## Behavior
Edit clinic name, status (Active / Suspended / Closed), optional phone and optional logo. Status uses the shared ClinicSelect and a Zod enum. Optional phone has 8–15 digits. The Slug field and hero metadata have been removed from the UI at the user’s request; any stored legacy slug remains internal. Upload and drag-and-drop accept PNG, JPG, SVG and WebP strictly below 400 KiB; the browser must be able to decode the image. Selected logos can be previewed and removed. Cancel and Escape discard unsaved changes. Save updates details, logo and the current page's clinic identity, and adds a history entry only when fields change. Saving a status change updates both badges, the status alert, persisted profile and change history. Saving from a state-preview URL clears the preview parameter so it cannot mask the saved status. Arabic/RTL, dark mode and narrow layouts reuse the shared workspace.

## Data boundary
The service is a local preview adapter using clinic-profile-preview-v1 in localStorage. There is no clinic API, authenticated actor, global slug availability check or real audit backend. Sample history and branch count come from Figma; status restrictions are not authorization controls. Storage failures are shown and do not report successful persistence. Replace service operations when API contracts are available. Other features currently retain their original independent sample clinic identity.

The Figma Suspended copy explicitly leaves available operations undefined; this UI reproduces the alert without inventing access rules. Global navigation/top bar are reused; pre-existing differences in those shared components are outside this screen's visual adjustments.
