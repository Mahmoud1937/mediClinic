# Clinic overview setup — Figma extraction

Source: [requested section](https://www.figma.com/design/MgG2BQvIX7A3YXclxP3gdh/CLINIC-SYSTEM?node-id=424-2276).

Only the three screens in this section and the sidebar instance were extracted. No application UI was changed.

| Reference | Preview | Generated reference | Source node |
| --- | --- | --- | --- |
| New clinic | [PNG](new-clinic.png) | [TSX](new-clinic.reference.tsx) | 424:2277 |
| Setup in progress | [PNG](setup-in-progress.png) | [TSX](setup-in-progress.reference.tsx) | 430:18154 |
| Running clinic | [PNG](running-clinic.png) | [TSX](running-clinic.reference.tsx) | 424:3667 |
| Sidebar | [PNG](sidebar.png) | [TSX](sidebar.reference.tsx) | 424:2278 |

Each reference has a matching `.notes.md` with Figma style/component descriptions. `assets/` contains the 54 downloaded image and SVG assets used by these references. Asset paths point locally to `./assets`.

The TSX files preserve the generated Figma prototype for later implementation; they are not integrated into the app or verified as working application components. Existing design tokens are in [design-system](../../design-system/README.md).

