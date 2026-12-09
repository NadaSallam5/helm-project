# Presentation themes

The single source remains `docs/slides.md`. Both themes render the same educational copy, commands, diagrams, speaker notes, slide count and timings. Theme selection does not require editing that Markdown file.

## Build and preview

Run from the repository root with Node/npm and the pinned Marp dependencies installed:

```bash
npm ci
npm run deck:personal
npm run deck:corporate
```

The personal build writes `docs/index.html`, the public offline deck. The corporate build writes **`docs/index.corporate.html`**, a private local offline deck. It never overwrites the public deck. Both embed all their images; viewing the HTML needs no network or Node runtime.

Open a generated HTML file directly in your browser, or preview one theme at a time:

```bash
npm run deck:preview -- --theme corporate
# Open http://localhost:4173 in your Windows browser; Ctrl+C stops it.
```

Use `--theme personal` for the personal preview. From WSL, you can also open the corporate HTML directly with Windows:

```bash
explorer.exe "$(wslpath -w "$PWD/docs/index.corporate.html")"
```

`npm run deck` remains the personal default. Equivalently, use `npm run deck -- --theme corporate`. No educational source changes are needed when switching. The original `docs/themes/future.css` is preserved.

## Private corporate inputs

The corporate theme is `docs/themes/corporate.css`. Its logo, backgrounds and recolored copies of the original SVG diagrams live under `docs/assets/corporate/`. Keep supplied reference material in `docs/brand-reference/` (or root `brand-reference/`). All of those paths, the corporate HTML and private review notes are intentionally ignored by Git and excluded from the public repository.

A public clone includes only the personal theme and generic switching tools. Corporate builds fail with a clear missing-assets message until the authorized local branding kit is restored. Do not extract licensed fonts from reference PDFs. Use only authorized font files or the system fallback documented in the private branding notes.

The corporate build adds presentation-only divider classes and swaps diagram asset paths in a temporary ignored Markdown file. It does not edit slides.md or the personal diagram assets. Temporary input is removed even if the build fails.

The existing `deck:pdf` and `deck:pptx` scripts remain **personal-only**. They are not a corporate export path. Any future corporate export must use a filename matching `docs/index.corporate.*` or be placed in ignored `build/`, never `docs/slides.pdf` or `docs/slides.pptx`.

## Before pushing

```bash
npm run check:public
git status --short
```

The supplied CI checks the tracked file list as well. Gitignore does not protect files already committed: the guard deliberately fails if a reference, corporate theme/asset or corporate export is tracked. Never force-add the ignored branding kit. Copy only approved public source into public ZIPs, deployment bundles or GitHub artifacts; do not zip the entire working directory.

When editing the teaching content later, render both themes and check cover, dividers, longest code lines, tables, diagram labels and footers again. Private QA screenshots and notes belong in ignored `build/`.
