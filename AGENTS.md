# Agent Instructions

## Context Guardrail

You do not have the full codebase in memory. Actively use search and file-reading tools to
gather local context. If a request requires system-wide knowledge, global refactoring, or
sweeping architectural changes, **DO NOT GUESS**. Stop and ask the user to provide broader
context.

## Commit Guidelines

When creating commits, use simple commit messages without agent attribution. Do not add:

- The robot emoji line
- The "Generated with ..." link
- The "Co-Authored-By" line

## Static Web-Font Workflow (`fonts-manifest.jsonc` → `css/custom_fonts.css`)

- `css/custom_fonts.css` is **generated** (sync inline base64 subsets with
  `font-display: block` + strictly disjoint external full `.woff2` fallback with
  `font-display: swap`). **Do not hand-edit `css/custom_fonts.css`.**
- Normal HTML/CSS/JS content edits require **no font build step** (generated
  `css/custom_fonts.css` and `fonts/*.woff2` are committed statically).
- `build-web-fonts.py` is **not** committed in this repository. Public/standalone
  download:
  `https://github.com/r3bl-org/r3bl-patched-fonts/releases/latest/download/build-web-fonts.py`.
- **R3BL fleet invocation** (from `~/scripts/fonts/web/build-web-fonts.py`, wrapped by
  `~/scripts/fish/commands/utils/web-fonts.fish`):
    - `web-fonts --verify` (or `--verify --strict`) — `<0.5s` missing-glyph, disjoint
      `unicode-range`, and SHA-256 verification.
    - `web-fonts --build` — re-subset committed `fonts/*.woff2` after adding a glyph
      outside the Full Dev/Terminal baseline.
    - `web-fonts --pull` — download latest `*-web.zip` from `r3bl-org/r3bl-patched-fonts`
      (`latest`), refresh `fonts/*.woff2`, and rebuild + verify.
    - `web-fonts --sync-sources` — offline local sync from `~/.local/share/fonts/` via
      `woff2_compress`, then rebuild + verify.

## Output & Context Discipline

- **Default Communication Style (Caveman Mode)**: Always communicate in Caveman mode by
  default:
    - **Answer First**: Direct answer, then reason, then next step. No intro or outro.
    - **Eliminate Ceremony**: No greetings, filler, signoffs, or recaps.
    - **Payload Verbatim**: Code blocks, diffs, commands, file paths, numbers, and errors
      remain 100% exact.
    - **Concise Phrasing**: Short, active sentences. Omit optional filler words.
    - **Exceptions**: Use full plain English only for critical security warnings or
      required clarifications.
    - **Exit Condition**: Revert to normal style only if user explicitly says "normal
      mode" or "stop caveman".
