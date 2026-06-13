# CLAUDE.md

Guidance for Claude Code working in this repository.

## What this is

The source for **ilham.sulaksono.id** — a single-page personal portfolio / résumé
site for Ilham Sulaksono (Principal Site Reliability Engineer). Static HTML/CSS/JS,
no framework, no build step.

## Architecture

```
index.html            # all page markup & content
styles.css            # full design system (CSS variables, dark/light, responsive)
app.js                # theme toggle, scroll reveals, count-up metrics, mobile menu
images/ilham.jpg      # portrait
assets/Ilham_Sulaksono_Resume.pdf   # linked from "Download CV"
.github/workflows/deploy.yml         # CI/CD
```

**Design system** — "telemetry / engineered" aesthetic:
- Fonts: Bricolage Grotesque (display) · Hanken Grotesk (body) · JetBrains Mono (labels/metrics). Loaded from Google Fonts in `index.html`.
- Color tokens are CSS variables in `:root` / `[data-theme="dark"]` and `[data-theme="light"]` at the top of `styles.css`. Single accent: signal-lime (`--accent`).
- Dark is default; theme is persisted in `localStorage` under key `ilham-theme`.
- Sections are tagged with monospace kickers (`// 02 — experience`). Experience uses a 3-column timeline (date | node | content) that collapses on mobile.

## Deployment

Push to `main` → GitHub Actions auto-deploys. **No manual step needed.**

The workflow (`.github/workflows/deploy.yml`):
1. Configures AWS from repo secrets (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`).
2. `aws s3 sync` → `s3://sulaksono-page/` with split cache headers:
   - `*.html` / `*.css` / `*.js` → `no-cache, must-revalidate`
   - images / PDF → `max-age=86400`
3. Prunes stale S3 objects (`--delete`).
4. Invalidates CloudFront (looked up by alias `ilham.sulaksono.id`).

**Infrastructure** (S3 bucket, CloudFront distribution, ACM cert, Route 53 record) lives
in a separate repo: [ilham9649/infrastructure](https://github.com/ilham9649/infrastructure)
under `terraform/sulaksono-page/`. This repo only ships content. Do not re-create AWS
resources here — change infra there.

## Local development

No build step. To preview:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

Or just open `index.html` directly.

## Conventions

- **Content lives in the HTML.** There is no CMS or data file. Update text directly in `index.html`. Key numbers are wrapped in `<strong class="metric">` for the lime highlight.
- **No comments in CSS** beyond the section banners; keep the token block at the top authoritative.
- **Accessibility:** every section has an `id`, the nav has `aria-label`, the theme toggle and menu toggle carry `aria-label` / `aria-expanded`. Preserve these. Respect `prefers-reduced-motion` (handled in `app.js` + a media query in CSS).
- **Cache headers are part of correctness.** If you add a new always-fresh file type, add it to the no-cache include list in `deploy.yml`. If you add a long-lived asset, it gets the 24h bucket automatically.
- Commits: Conventional Commits — `feat:`, `fix:`, `chore:`, `docs:`, `ci:`.

## Updating the résumé content

The canonical source is the PDF in `assets/`. When the résumé changes:
1. Drop the new PDF into `assets/Ilham_Sulaksono_Resume.pdf` (keep this exact name).
2. Update the corresponding text in `index.html` (experience bullets, metrics, skills).
3. Update the four hero metrics in `index.html` if the headline numbers changed.
4. Push — CI/CD does the rest.
