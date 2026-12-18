# Implementation report

**December 16, 2026 · Local production build · Windows, Node 24.24.0 and Chrome 159**

The portfolio runs in the new Operator-Sosa-Portfolio folder. The original Git history is preserved locally on `legacy/portfolio`. The new application is in the working copy on `feature/operator-interface`. The implementation was pushed to a separate GitHub repository. No public deployment or DNS change was made.

## What works

- A keyboard-operated main menu, a short skippable startup sequence, session awareness, optional sound, Lite mode and reduced-motion support.
- Seven portfolio sections with six statically generated case studies. The dossier covers UTSA Computer Engineering, Less2Close, the Conrad Blucher Institute, Headstarter AI, ColorStack and tutoring. A one-page [résumé](../public/resume/jeremiah-sosa.pdf) is downloadable without signing in.
- Eight equipment regions with matching HTML buttons, body markers, contextual links, camera transitions and separate rear and wrist views. The included experience uses three original renders. The [Spline adapter](character.md) accepts an authored external scene.
- Project selection, architecture diagrams, technology examples, filterable objectives, mobile navigation and contact drafting. The [contact route](contact.md) validates input and supports Turnstile and Resend.
- Custom icon, social preview, canonical metadata, Person and CreativeWork markup, robots directives and sitemap. Deployment credentials and the final canonical URL are optional during development.

## Verification

| Check | Result |
| --- | --- |
| Next.js 16.5.2 production build | Passed. Generated all seven main pages, six case studies and static metadata endpoints. |
| Strict TypeScript and ESLint | Passed |
| Vitest | 15 passed. Contact validation, throttling, mocked providers, project relationships, assets and camera mapping. |
| Playwright | 12 passed. Covered downloads, keyboard and mobile navigation, intro skip, persisted Lite setting, all eight regions, all six case studies, a missing project, filters and a draft without mail delivery. |
| Responsive layout | Tested eight routes at 1440 × 900, 1024 × 768, 820 × 1180, 390 × 844 and 320 × 640. No horizontal page overflow or off-screen controls detected in the final checks. |
| axe-core | No violations in the tested WCAG 2.0 and 2.1 A/AA rule sets on the main screens and Semaphore. Manual screen-reader and cross-browser testing remain useful. |

### Mobile Lighthouse

These are medians of three runs per mode against the local production homepage using Lighthouse 13.8.0, simulated mobile throttling and a 412 × 823 viewport. Lite mode was selected in browser storage and the HTTP cache cleared before navigation. Full mode used a fresh profile. External monitoring, 3D assets and email integrations were disabled.

| Mode | Performance | Accessibility | Largest contentful paint | Cumulative layout shift | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: |
| Lite | 100 | 100 | 1.50 s | 0.0004 | 15 ms |
| Full | 100 | 100 | 1.58 s | 0 | 20 ms |

[All six results](lighthouse.json) show performance scores from 98 to 100. The slowest largest paint was 2.24 s. The earlier Lite measurement was 4.4 s. Supplying a 39 KB mobile operator, downsizing the environment and limiting prefetching reduced the initial transfer. These measurements cover the local home screen. Production field performance and real-user INP remain unknown.

## Screenshots

[Initialization](screenshots/boot.webp) · [Desktop](screenshots/home.webp) · [Tablet](screenshots/home-tablet.webp) · [Phone](screenshots/home-mobile.webp)

![Desktop main menu](screenshots/home.webp)

[Loadout overview](screenshots/loadout.webp) · [Wrist device on mobile](screenshots/wrist.webp) · [Rear equipment](screenshots/rear.webp)

![Rear equipment inspection](screenshots/rear.webp)

[Service record](screenshots/service-record.webp) · [Projects](screenshots/projects.webp) · [Semaphore case study](screenshots/case-study.webp) · [Systems](screenshots/systems.webp) · [Mission log](screenshots/mission-log.webp) · [Comms](screenshots/contact.webp)

## Priorities before a public launch

1. **Contact and professional review.** Confirm the desired professional address, public domain, résumé wording and project access labels. No GPA, graduation date, invented credentials, fabricated impact metrics or availability claims were added. Add verified certifications only if applicable. The portfolio case study links to the main menu. Its source is available on [GitHub](https://github.com/jeremiahsosa77/Operator-Sosa-Portfolio).
2. **Delivery and operations.** Configure the five contact settings on the intended host. Test real mail only with permission. For multiple server instances, enforce rate limits at the edge or in a shared store. Enable analytics and error reporting only if wanted. Check canonical and social URLs on the intended origin.
3. **Device verification.** Check Safari, Firefox, hardware keyboards, screen readers and physical phones. Exercise active Turnstile on an authorized preview. Collect field measurements after launch.
4. **Optional scene upgrade.** Build or license a rigged original character and author the Spline controls. No production 3D model or real scene was supplied. A working external scene still needs visual verification. Replace the MoveWise concept illustration and access screens with approved product screenshots as they become available.

[Setup](../README.md) · [Architecture](architecture.md) · [Source evidence and artwork](assets.md)
