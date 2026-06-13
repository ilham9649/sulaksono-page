# AGENTS.md

Source for **ilham.sulaksono.id** — a static personal portfolio/résumé site.

## Repository Structure

```
index.html            # all page markup & content (content lives here — no CMS)
styles.css            # design system: CSS variables, dark/light, responsive
app.js                # theme toggle, scroll reveals, count-up metrics, nav, mobile menu
images/ilham.jpg      # portrait
assets/Ilham_Sulaksono_Resume.pdf   # "Download CV" target
.github/workflows/deploy.yml         # CI/CD to S3 + CloudFront
```

## Deployment

Push to `main` → GitHub Actions deploys. No manual step, no build step.

Workflow syncs to `s3://sulaksono-page/`:
- `*.html` / `*.css` / `*.js` → `Cache-Control: no-cache, must-revalidate`
- images / PDF → `Cache-Control: max-age=86400`
- stale objects pruned with `--delete`
- CloudFront invalidated by alias lookup (`ilham.sulaksono.id`)

Required repo secrets: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`.

AWS resources (S3, CloudFront, ACM, Route 53) are in [ilham9649/infrastructure](https://github.com/ilham9649/infrastructure) → `terraform/sulaksono-page/`. This repo only ships content.

## Local Development

```bash
python3 -m http.server 8000    # http://localhost:8000
```

## Code Style Guidelines

### Content
- All copy lives directly in `index.html`. There is no data file or CMS.
- Wrap highlighted numbers in `<strong class="metric">` for the lime accent.
- Keep the four hero metrics accurate to the résumé.

### CSS
- Design tokens are CSS variables at the top of `styles.css` (`:root`, `[data-theme="dark"]`, `[data-theme="light"]`). Change colors there, not inline.
- Single accent color (`--accent`, signal-lime). Do not introduce a second accent.
- Two-space indentation. Section banners as comments; otherwise minimal comments.
- Preserve the responsive breakpoints (900 / 720 / 480 px) and the `prefers-reduced-motion` block.

### JavaScript
- `app.js` is plain JS, IIFE-wrapped, no dependencies.
- Respect `prefers-reduced-motion` — gated in every animation path.
- Theme is persisted under `localStorage` key `ilham-theme` (default `dark`).

### Accessibility
- Every section needs an `id`; nav links point at them.
- Keep `aria-label` / `aria-expanded` on the theme toggle and mobile menu button.
- Images carry `alt` text.

### Deployment correctness
- Cache headers in `deploy.yml` are part of correctness: any new always-fresh file type must be added to the no-cache `--include` list. Long-lived assets inherit the 24h bucket automatically.

## Git Commit Conventions

Conventional Commits: `type: description` — types: `feat`, `fix`, `chore`, `docs`, `ci`, `style`.

## Before Submitting Work

1. Preview locally (`python3 -m http.server`), check both themes and a narrow viewport.
2. Confirm no console errors.
3. If you added a file type, update the `deploy.yml` cache rules accordingly.
4. Push — CI/CD deploys to <https://ilham.sulaksono.id>.
