# Planet Earth v2.0 Patch Notes

[![make.fun](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Rezzrizz25/makefun-earth-patch-notes/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Rezzrizz25/makefun-earth-patch-notes/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

Entry for [Planet Earth v2.0 Patch Notes — $2](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c) on make.fun — one line, the sharpest patch note for Planet Earth v2.0: "Fixed a bug where autocorrect changed correctly spelled words. It now changes them faster." It commits to the changelog fiction, names a real, mildly annoying truth (autocorrect "fixing" words you spelled right), then turns the fix into a regression — the fix makes it faster, not better — with a straight engineer's face and no explanation of the joke.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the patch note to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–180 chars, non-blank, single line), writes the patch note with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `prompt.txt` — the exact prompt this entry was built from.
