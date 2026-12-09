# r1xo Website (`site/`)

Static, modular multi-page website for **r1xo** (landing page, install guide, documentation hub, FAQ,
and the live server browser). Deployed to **Cloudflare Pages** as project `r1xo-hub` at
`r1xo.imaginary.network`; there is no build step.

## Structure

- `index.html` — Clean landing page (no technical taxonomy).
- `install.html` — Tabbed install guides (3.19 Retail, 3.3.3.3 QA, Linux/Proton, Build from Source).
- `docs.html` — Modular documentation workspace with instant `/` search and `#<module>` deep links.
- `faq.html` — Filterable FAQ.
- `servers.html` — Live server browser backed by `master.imaginary.network/api/v1/servers`.
- `download.html` — Turnstile-gated server-data download form.
- `functions/api/server-download.js` — Pages Function that verifies Turnstile and redirects to the
  private server-data host; requires the `TURNSTILE_SECRET` environment variable on the project.
- `css/` — Modular stylesheets (`tokens.css`, `base.css`, `layout.css`, `components.css`).
- `js/config.js` — Central version, compatibility, repository URL and master-server config.
- `js/content/` — Data modules (`install.js`, `docs.js`, `faq.js`).
- `js/components/` — Shared shell (`shell.js`) and interactive views (`nav.js`, `install-view.js`, `docs-view.js`, `faq-view.js`, `ui.js`, `reveal.js`).

## Local Preview

ES modules require HTTP rather than `file://`:

```powershell
python -m http.server 8088 --directory site
```

Then open `http://127.0.0.1:8088/`.

## Deployment

The site is deployed to the Cloudflare Pages project `r1xo-hub` (production domain
`r1xo.imaginary.network`). Deployments are manual:

```powershell
cd site
npx wrangler pages deploy . --project-name r1xo-hub --branch main
```

Run it from inside `site/`: Pages Functions are resolved from `./functions` in the working
directory, so deploying the parent directory would upload the static pages without the download
gate. Set `TURNSTILE_SECRET` in the Pages project before deploying. When renaming this
repository or the server repository, update the fallback defaults in `site/js/config.js`
(`launcherRepo`, `clientRepo`, `serverRepo`, `defaultBranch`).

## UI & CSS Standards

- **CSS-first, minimal JS**: Use native HTML and pure CSS for drawers, tabs, accordions, and scroll reveals (`<details>`, checkbox/radio toggles, `@supports (animation-timeline: view())`). Keep JS strictly for dynamic features (master server fetch, docs search, clipboard copy).
- **Spacing & standards**: Follow the 4 px (`--space-1`..`--space-6`) scale in `css/tokens.css`, avoid stacking global list margins onto Grid/Flex `gap`, keep zero undefined `var(--*)` tokens, avoid deprecated CSS properties, maintain `-webkit-backdrop-filter` parity, and preserve visible `:focus-visible` states and `prefers-reduced-motion` guards.
