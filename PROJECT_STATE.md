# Project state

## Workflow 1.2.3 — checkpoint reference

- Repository: `hajosattila/youtube-subtitle-position-shift`; state branch: `main`; remote ref: `refs/heads/main`.
- Verified pre-1.2.2 migration remote tip: `ae5a52d1ddcabce22c92f2677ca51740191bced4`. The 1.2.2 documentation migration extended that tip. Explicit EXIT checkpoints remain authoritative for RESUME; verify the live ref and ancestry.
- Earlier recorded checkpoint: `d8e27547f4a39a3616f31574b7799423a504dfc8`. Previously verified application version: `1.0.1`.
- Implementation, versions, acceptance and pending work are unchanged. Only documentation and remote metadata are verified by this migration.

## Current on main

- [YouTube Subtitle Position Shift](https://github.com/hajosattila/youtube-subtitle-position-shift) is an MIT-licensed userscript that raises existing captions to a bottom offset of 12% to keep them above the player controls. It matches `https://www.youtube.com/*`. Caption availability and activation are handled by YouTube.
- `youtube-subtitle-position-shift.user.js` is at version 1.0.1. It injects CSS immediately and uses a MutationObserver fallback for caption changes. The 1.0.1 import (`bb463ab`) addresses caption flicker during line changes. Both imported versions, 1.0.0 and 1.0.1, have Git tags.
- `README.md` contains the direct GitHub installation badge, browser extension instructions, and the public description. The removal of the separate Greasy Fork install link is recorded in `08f3844`. `LICENSE` contains the full MIT terms.
- [Greasy Fork listing](https://greasyfork.org/en/scripts/593375-youtube-subtitle-position-shift) was recorded as showing version 1.0.1 and README content. GitHub installations can receive updates from the raw `main` URL when the userscript manager checks for updates and detects a higher version. Violentmonkey displayed that URL as its configured download source.

## Planned and pending

- The maintainer plans to evolve the shared README as screenshots and features become available. No specific feature work or release is pending.
- There is no `testing` branch or change awaiting release approval.

## Limitations and unverified behavior

- The maintainer reported that an earlier missing-captions issue cleared after a reboot. There is no confirmed script defect from that incident.
- No end-to-end browser or update-delivery test was run for this documentation change.
