# Architecture

## Rendering

Next.js App Router statically generates the main portfolio routes and the individual case studies. Only the contact API needs request-time server logic. The root layout loads local font packages, metadata defaults, the persistent interface and opt-in analytics. Each page supplies its own title, description and canonical URL. Person and CreativeWork data come from the same typed files as the visible pages.

The original React Router menu, player identity and Quest Log informed the new navigation, dossier and objectives. The legacy branch retains the older implementation, including roughly 50 MB of video. Those videos are absent from the new application bundle. The new working directory uses a separate GitHub repository at [Operator-Sosa-Portfolio](https://github.com/jeremiahsosa77/Operator-Sosa-Portfolio).

| Route | Main responsibility |
| --- | --- |
| `/` | Keyboard menu, identity, equipment entry and featured research |
| `/service-record` | Professional profile, education, experience and résumé |
| `/projects` and `/projects/[slug]` | Select an operation or open a direct static case study |
| `/loadout` | Eight equipment controls, camera states, animated detail panel |
| `/systems` | Technical examples grouped into eight categories |
| `/mission-log` | Filterable goals and accomplishments |
| `/contact` and `/api/contact` | Drafting, verification and server-side mail submission |

## Interaction

[Console](../src/components/Console.tsx) owns dialogs, keyboard exits, the intro, audio and display preferences. A React context shares Lite and reduced-motion state. Session storage gates the intro. Local storage retains the display preference. Storage failures leave links and core navigation functional.

The [home view](../src/components/Home.tsx) uses a responsive image element and geometry measured with ResizeObserver to keep the two callouts attached. [Inspection](../src/components/character/Inspector.tsx) uses the normalized equipment coordinates and camera lookup in [loadout data](../src/data/loadout.ts). CSS transitions interrupt cleanly on selection. Distinct rear and wrist images crossfade. The scene adapter lazily imports the Spline runtime only when a scene URL and motion preferences allow it. The scene stays secondary to HTML content and controls.

Styling uses Tailwind CSS with custom HUD styles. CSS owns the ambient effects and camera transforms. Motion handles contextual reveals. No second timeline library, global state store, hosted database or separate WebGL engine is required by the chosen interface.

## Service boundaries

[Contact](contact.md) covers the request size limit, origin checks, Zod validation, rate control, Turnstile and Resend. The form distinguishes acceptance by the mail provider from confirmed inbox delivery. No submission database is used. Sentry and Vercel Analytics are optional and omitted from local reporting without configuration.

## Verification

Unit tests exercise schema and API failures with mocked providers and check content relationships. Playwright uses the built site for navigation, image loading, form behavior, viewport checks and automated accessibility scans. See [the implementation report](report.md) for measured scope and unresolved checks.
