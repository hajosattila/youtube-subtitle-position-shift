# Project state

## Remote checkpoint and verification

- Workflow: 1.2.1; remote ref: `refs/heads/main`. This documentation migration does not change implementation or acceptance status. Existing branch-specific status and pending work remain authoritative. Resume an explicit EXIT handoff on its recorded branch; defaults apply only to fresh tasks. Do not treat the latest tip alone as proof of a prior EXIT checkpoint.

- Repository: `hajosattila/youtube-subtitle-position-shift`; checkpoint branch: `main`.
- Verified pre-state-update checkpoint: `d8e27547f4a39a3616f31574b7799423a504dfc8`. Verify live ref and ancestry before resuming; the subsequent state-only commit extends this checkpoint.
- Application version verified in the pre-migration remote source: `1.0.1`. No application changes, version bump, release, or acceptance decision are part of this migration.
- Existing acceptance, pending work, and historical checks remain as documented below. This migration verifies repository metadata and documentation diffs only; no new application runtime, build, external sync, or deployment validation was performed.

## Current on main

- [YouTube Subtitle Position Shift](https://github.com/hajosattila/youtube-subtitle-position-shift) is an MIT-licensed userscript that raises existing captions to a bottom offset of 12% to keep them above the player controls. It matches `https://www.youtube.com/*`. Caption availability and activation are handled by YouTube.
- `youtube-subtitle-position-shift.user.js` is at version 1.0.1. It injects CSS immediately and uses a MutationObserver fallback for caption changes. The 1.0.1 import (`bb463ab`) addresses caption flicker during line changes. Both imported versions, 1.0.0 and 1.0.1, have Git tags.
- `README.md` contains the direct GitHub installation badge, browser extension instructions, and the public description. The removal of the separate Greasy Fork install link is recorded in `08f3844`. `LICENSE` contains the full MIT terms.
- [Greasy Fork listing](https://greasyfork.org/en/scripts/593375-youtube-subtitle-position-shift) publicly shows version 1.0.1 and README content. The maintainer manages the Greasy Fork settings. GitHub installations can receive updates from the raw `main` URL when the userscript manager checks for updates and detects a higher version. Violentmonkey displayed that URL as its configured download source.

## Planned and pending

- The maintainer plans to evolve the shared README as screenshots and features become available. No specific feature work or release is pending.
- There is no `testing` branch or change awaiting release approval.

## Limitations and unverified behavior

- The maintainer reported that an earlier missing-captions issue cleared after a reboot. There is no confirmed script defect from that incident.
- The current Greasy Fork automatic sync and webhook settings were not verified. The README still uses a relative `LICENSE` link, which may resolve incorrectly on Greasy Fork.
- No end-to-end browser or update-delivery test was run for this documentation change.
