# SOSA // Operator Interface

Jeremiah Sosa’s interactive software engineering portfolio. Open the main menu with a keyboard, inspect equipment, read the six engineering case studies, or download the [one-page résumé](public/resume/jeremiah-sosa.pdf).

![Main menu](docs/screenshots/home.webp)

## Run locally

Use Node 24 LTS and npm. The dependencies and fonts are locked locally with npm. The [Next.js App Router](https://nextjs.org/docs/app/getting-started/installation) application runs without credentials.

```sh
npm ci
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). Check the server output if the port is occupied. The local Windows workspace also has an ignored Node 24 installation because the system default was 22.10.0. For the existing checkout, PowerShell can run the installed commands with the following session-only adjustment.

```powershell
$env:Path = "$PWD\.tools\node_modules\node\bin;$env:Path"
node --version
npm.cmd run dev
```

Use the up and down arrows in the main menu and press Enter to select. The first selection opens the service record. Escape backs out of an inspection, closes a dialog or returns to the menu. The header controls enable sound and select Lite mode. Sound defaults to off. The skippable intro runs once per browser session. Reduced motion bypasses the intro, ambient motion and the optional 3D scene.

## Edit the portfolio

| File | Purpose |
| --- | --- |
| [Profile](src/data/profile.ts) | Degree, work, leadership, contacts and certification status |
| [Projects](src/data/projects.ts) | All six case studies, stack, evidence and demo links |
| [Equipment](src/data/loadout.ts) | Hotspots, framing, text and destinations |
| [Skills](src/data/skills.ts) and [objectives](src/data/objectives.ts) | Systems inventory and mission log |
| [Design tokens](src/app/globals.css) and [page styles](src/styles) | Fonts, colors, scale, geometry and motion |
| [Résumé source](scripts/resume.py) | Separately editable print copy. Keep it synchronized with the profile. |

The PDF is ready to serve. To regenerate it, install the JavaScript dependencies for the local fonts, then install Python 3.10+ with `reportlab`, `fonttools` and `brotli`. Run `python scripts/resume.py`. No Python runtime is needed by the site.

## Check changes

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The browser suite starts the production server on 127.0.0.1 port 3033 by default. To use an existing local build set `BASE_URL` to its origin. Set `PLAYWRIGHT_CHANNEL=chrome` to use installed Chrome. With the production server running, `node scripts/screenshots.mjs` updates the [screenshots](docs/screenshots). The [checks workflow](.github/workflows/checks.yml) runs the build and tests on GitHub. No deployment step is included.

## Configure integrations

Copy [.env.example](.env.example) to the ignored `.env.local` if needed. Rebuild when public variables change. Public variables are visible in the browser.

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public HTTPS origin, without a path. Used for canonicals, social previews, sitemap and structured data. Falls back to the Vercel production host, then a non-indexed localhost build. |
| `NEXT_PUBLIC_SPLINE_SCENE_URL` | Optional authored Spline scene for the inspector. The stills work independently. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` | Public widget and private server validation keys |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Private Resend key, verified sender and recipient |
| `NEXT_PUBLIC_ANALYTICS_ENABLED` | Set to `true` after enabling [Vercel Web Analytics](https://vercel.com/docs/analytics/quickstart) in the intended project. |
| `SENTRY_DSN` and `NEXT_PUBLIC_SENTRY_DSN` | Optional server and browser error reporting. The [Sentry setup](https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/) omits event user and request objects. |

The contact page offers **Copy draft** and LinkedIn when email delivery is unavailable. [Contact setup](docs/contact.md) explains provider configuration, testing and the limits of in-memory throttling. No database, subscription or hosted model is required.

## Preview and deployment

1. Keep development in a separate repository or feature branch. The local branch `legacy/portfolio` preserves the original Create React App history at `dff268a`. The remote portfolio, production branch, deployment and DNS are untouched.
2. When authorized, create a separate Vercel preview from this folder. Select the Next.js preset, Node 24, `npm ci` and `npm run build`. A static export cannot run the contact API.
3. Set the intended environment variables and add any preview and production hostnames in Turnstile. Check the direct project URLs, metadata, PDF, Lite mode and contact fallback. Verify real delivery only with permission.
4. After approval for public launch, add the domain in Vercel and use the exact records Vercel supplies at the active DNS provider. If Namecheap manages DNS, use Advanced DNS there. Preserve unrelated mail and verification records. Change the canonical origin and rebuild before promoting.

## Handoff

- [Implementation report and screenshot gallery](docs/report.md)
- [Architecture](docs/architecture.md)
- [Character model, event and camera contract](docs/character.md)
- [Assets, generation prompts and source evidence](docs/assets.md)
