# Resources

- [px to em converter](https://tinyurl.com/y78ezysh)
- [CSS line height property tool to play with](https://tinyurl.com/y72dqrzx)
- [CSS Grid overview](https://tinyurl.com/oavrhp8)
- [My Planner app for CSS Grid example](https://maretidris.github.io/planner-web-app/)
- [CSS link styling](https://tinyurl.com/ybk9onpv)
- [Regex101](https://tinyurl.com/y7dn8zqu)

## Fonts

This site uses zero-flicker, render-blocking inline base64 WOFF2 subsets paired with
strictly disjoint external full `.woff2` fallbacks, driven by
[`fonts-manifest.jsonc`](fonts-manifest.jsonc).

- **Normal content edits require no font build step:** `css/custom_fonts.css` and
  `fonts/*.woff2` are committed statically (do **not** hand-edit `css/custom_fonts.css`).
- **Build tooling is intentionally NOT committed in this repository:** Download the
  canonical `build-web-fonts.py` script directly from the rolling `latest` release of
  [`r3bl-org/r3bl-patched-fonts`](https://github.com/r3bl-org/r3bl-patched-fonts):
  `https://github.com/r3bl-org/r3bl-patched-fonts/releases/latest/download/build-web-fonts.py`

```bash
curl -fsSL https://github.com/r3bl-org/r3bl-patched-fonts/releases/latest/download/build-web-fonts.py -o /tmp/build-web-fonts.py
python3 /tmp/build-web-fonts.py --verify --strict   # verify committed CSS & site glyphs
python3 /tmp/build-web-fonts.py --build             # rebuild css/custom_fonts.css from committed .woff2
python3 /tmp/build-web-fonts.py --pull              # pull latest *-web.zip from GitHub Releases & rebuild
```

- [How to add custom fonts to any website](https://tinyurl.com/y22akkgb)
- [Can I use... -> TTF/OTF font file format browser support](https://caniuse.com/#search=ttf)
- [url() CSS function](https://tinyurl.com/yboxsvp6)
- [@font-face CSS at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face)
- [src CSS descriptor of the @font-face rule](https://tinyurl.com/y8tvx7os)

# Change master to main

The
[Internet Engineering Task Force (IETF) points out](https://tools.ietf.org/id/draft-knodel-terminology-00.html#rfc.section.1.1.1)
that "Master-slave is an oppressive metaphor that will and should never become fully
detached from history" as well as "In addition to being inappropriate and arcane, the
[master-slave metaphor](https://github.com/bitkeeper-scm/bitkeeper/blob/master/doc/HOWTO.ask?WT.mc_id=-blog-scottha#L231-L232)
is both technically and historically inaccurate." There's lots of more accurate options
depending on context and it costs me nothing to change my vocabulary, especially if it is
one less little speed bump to getting a new person excited about tech.

You might say, "I'm all for not using master in master-slave technical relationships, but
this is clearly an instance of master-copy, not master-slave"
[but that may not be the case](https://mail.gnome.org/archives/desktop-devel-list/2019-May/msg00066.html).
Turns out the original usage of master in Git very likely came from another version
control system (BitKeeper) that explicitly had a notion of slave branches.

- https://dev.to/lukeocodes/change-git-s-default-branch-from-master-19le
- https://www.hanselman.com/blog/EasilyRenameYourGitDefaultBranchFromMasterToMain.aspx

[#blacklivesmatter](https://blacklivesmatter.com/)
