## Context and Token Efficiency

- Read only files relevant to the current task.
- Use targeted searches instead of scanning the repository.
- Avoid reading unchanged files repeatedly.
- Do not scan node_modules, dist, build, or generated files.
- Reuse existing components, utilities, and design tokens.
- Use Figma MCP only when required.
- Avoid redundant MCP tool calls.
- Inspect only the requested Figma frame.
- Do not fetch the entire Figma file.
- Reuse previously extracted design specifications when still valid.
- Run targeted tests before broader validation.
- Keep explanations and summaries concise.
- Avoid unrelated refactoring.
- Preserve existing architecture and business logic.