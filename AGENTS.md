<!-- AI workflow template: 1.1.1 -->

# Development instructions

This repository is a standalone browser userscript. Edit `youtube-subtitle-position-shift.user.js` for script behavior and metadata, and `README.md` for installation and feature documentation. `LICENSE` contains the MIT license. The script uses plain JavaScript, DOM APIs, and CSS. There is no package manager, build step, test suite, or CI configuration.

Write documentation, code comments, and developer-facing text in English. Communicate with the maintainer in Hungarian. Preserve existing user-facing language and localization. Keep script metadata and userscript-manager compatibility in mind, especially the name, namespace, and installation URL used by existing installations.

## Session Initialization

- Read PROJECT_STATE.md at session start; use the repository as the source of truth, not assumed conversation history.
- Verify the active Git branch and working tree before changes; follow branch-specific rules.
- Report discrepancies between documentation and implementation instead of silently resolving them.

## Execution Efficiency

- Inspect only relevant files; avoid redundant reads, tool calls, and repository-wide analysis.
- Keep changes minimal and scoped; reuse existing patterns. Avoid unsolicited refactors, dependencies, and features.
- Run targeted validation; never skip required checks to save tokens. Keep updates concise.

## Model and Reasoning Recommendations

- Assess complexity before implementation. Recommend a lighter model or lower reasoning for routine tasks, or escalation for complex work; briefly justify recommendations when useful.
- Pause and report blockers after repeated failures instead of making speculative changes.
- Never claim unconfirmed model switches or invent token, quota, or context statistics.

## Session Lifecycle and Completion

- Continue related work; flag stale or conflicting context. Recommend a fresh session for unrelated objectives or unreliable context, not length alone.
- End each implementation task with a concise status, changed files, validation, limitations, and next-step model/reasoning recommendation if useful.
- Include one session recommendation: CONTINUE (related work remains), NEW SESSION (fresh context needed), or CLOSE (objective complete).
- Preserve necessary handoff state. Session closure never authorizes release.

## Testing and Release Workflow

- Before pushing a build for user testing through an existing version-based update mechanism, increment its version according to project conventions so installed copies detect the update. Documentation-only changes must not bump application versions; this does not authorize a stable release.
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

- Update PROJECT_STATE.md for significant decisions, milestones, unresolved issues, and handoffs; change AGENTS.md only for permanent rules.
- Keep both concise and current. Remove obsolete or duplicate material; never store secrets, sensitive personal information, or a chronological log.

## Cross-AI Compatibility

- AGENTS.md and PROJECT_STATE.md are canonical and provider-independent; support manual initialization.
- Do not create or maintain separate AI-specific memory or instruction files without explicit approval; if required, use a minimal reference without duplicating content.
- Preserve existing AI-specific files and report conflicting instructions; avoid provider-specific documentation dependencies.
