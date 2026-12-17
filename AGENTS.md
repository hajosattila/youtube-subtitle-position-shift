# Development instructions

This repository is a standalone browser userscript. Edit `youtube-subtitle-position-shift.user.js` for script behavior and metadata, and `README.md` for installation and feature documentation. `LICENSE` contains the MIT license. The script uses plain JavaScript, DOM APIs, and CSS. There is no package manager, build step, test suite, or CI configuration.

Write documentation, code comments, and developer-facing text in English. Communicate with the maintainer in Hungarian. Preserve existing user-facing language and localization. Keep script metadata and userscript-manager compatibility in mind, especially the name, namespace, and installation URL used by existing installations.

## Session Initialization

- At the start of each new development session, read PROJECT_STATE.md to establish the current project context.
- Verify the active Git branch and working tree status before making changes.
- Use the repository as the source of truth.
- Do not assume access to previous conversation history.
- Follow the established Git workflow and branch-specific rules.
- If documentation conflicts with the current implementation, report the discrepancy instead of silently resolving it.

## Execution Efficiency

- Inspect only files relevant to the current task.
- Avoid unnecessary repository-wide analysis.
- Keep changes minimal and strictly within the requested scope.
- Avoid redundant tool calls and repeated file reads.
- Run targeted validation appropriate to the change.
- Do not skip necessary validation solely to reduce token usage.
- Keep progress updates and final summaries concise.
- Recommend a higher reasoning effort when complex debugging or architectural changes justify it.
- Reuse existing components and established patterns.
- Avoid unsolicited refactoring, dependencies, and feature additions.

## Testing and Release Workflow

- For projects with an established testing and main branch workflow, implement, validate, commit, and push development changes to testing first. If the active branch is not the designated development branch, report this and request permission before switching.
- After pushing to testing, report the commit, validation results, any unverified behavior, and the simplest existing way for the user to test the change. Stop and wait for release approval.
- Do not publish to main, deploy to production, or create a stable release without explicit approval for the completed change. A development request alone is not release approval.
- A clear approval such as "mehet" after the testing handoff is sufficient to release the pending change when its meaning is unambiguous. Manual user testing is optional; do not claim it occurred unless confirmed.
- After approval, follow the existing project-specific release, versioning, changelog, and branch synchronization rules. Preserve unrelated experimental changes on testing and independent branches.
- Do not introduce beta versioning, new branches, CI/CD workflows, or additional testing infrastructure without explicit approval. Use existing project-specific testing methods and report their limitations.
- For projects without a testing branch, follow the established project workflow; do not create branches automatically.

This project publishes from `main`, which backs the direct GitHub installation link and is the intended Greasy Fork sync source. For script changes, run `node --check youtube-subtitle-position-shift.user.js` and, when possible, verify behavior in a userscript manager on a YouTube video with captions. For a script release, increment the metadata `@version` so update checks can detect it. Existing version tags use `vX.Y.Z`. Documentation alone does not require a script version bump.

The GitHub README is the canonical public description and is also used on Greasy Fork. Use absolute URLs for shared images and file links. Keep the GitHub install badge pointed at the raw userscript and omit a separate Greasy Fork installation link in the README. Preserve unrelated work and avoid force-pushing.

## Documentation Maintenance

- Update PROJECT_STATE.md when significant project decisions, milestones, or unresolved issues change.
- Update AGENTS.md only when permanent development rules change.
- Keep both files concise, accurate, and free of redundant or obsolete information.
- Do not turn PROJECT_STATE.md into a chronological development log.
- Do not include credentials, tokens, secrets, or sensitive personal information.
- Preserve relevant project context when preparing a session handoff.

## Cross-AI Compatibility

- Use AGENTS.md and PROJECT_STATE.md as the canonical project documentation across all AI development tools.
- Keep project documentation independent of any specific AI model, provider, or development environment.
- Do not create or maintain separate AI-specific project memory or instruction files within the repository without explicit user approval.
- If an AI-specific instruction file is required, prefer a minimal reference to the canonical documentation instead of duplicating its contents.
- Do not automatically delete, overwrite, or modify existing AI-specific configuration or instruction files.
- Do not introduce provider-specific dependencies into the canonical project documentation.
- Report any conflicting AI-specific instructions before proceeding.
- Preserve compatibility with AI development environments that require manual initialization.
