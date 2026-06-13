# sulaksono-page — ilham.sulaksono.id

Personal portfolio & résumé site for **Ilham Sulaksono**, Principal Site Reliability Engineer.
Single static page, no framework, no build step. Live at **<https://ilham.sulaksono.id>**.

## Architecture

- **Frontend:** static site
  - `index.html` — all content & markup
  - `styles.css` — design system (CSS variables, dark/light, responsive)
  - `app.js` — theme toggle, scroll reveals, count-up metrics, mobile menu
  - `images/ilham.jpg` — portrait
  - `assets/Ilham_Sulaksono_Resume.pdf` — downloadable CV
- **Hosting:** S3 bucket `sulaksono-page` (ap-southeast-3) + CloudFront (OAC, ACM, custom domain)
- **Infrastructure:** Terraform in [ilham9649/infrastructure](https://github.com/ilham9649/infrastructure) → `terraform/sulaksono-page/`

This repo ships **content**. AWS resources are owned by the infrastructure repo.

## Deployment

Push to `main` → GitHub Actions auto-deploys:

- `*.html` / `*.css` / `*.js` → S3 with `no-cache`
- images / PDF → S3 with 24h cache
- stale S3 objects pruned (`--delete`)
- CloudFront invalidated (looked up by alias `ilham.sulaksono.id`)

**No manual deployment needed.** Just push.

### Required GitHub secrets

| Secret                 | Description                                  |
|------------------------|----------------------------------------------|
| `AWS_ACCESS_KEY_ID`    | IAM key with S3 + CloudFront access          |
| `AWS_SECRET_ACCESS_KEY`| IAM secret key                               |
| `AWS_REGION`           | `ap-southeast-3` (bucket region)             |

## Local development

```bash
python3 -m http.server 8000   # open http://localhost:8000
```

No build step. Edit `index.html` / `styles.css` / `app.js` directly.

## Design

- Aesthetic: "telemetry / engineered" — signal-lime accent on deep ink.
- Fonts: Bricolage Grotesque (display), Hanken Grotesk (body), JetBrains Mono (labels).
- Dark mode default; light mode toggle in the nav; preference persisted.
- Fully responsive (breakpoints at 900 / 720 / 480 px). Honors `prefers-reduced-motion`.
