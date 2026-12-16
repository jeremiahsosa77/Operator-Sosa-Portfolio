# Assets and content sources

## Art

The built-in OpenAI image generation tool produced the source PNGs during this project. The references informed composition and mood. No extracted game models, textures, sound or interface files are included. The operator is an original, unarmed, fictional avatar. The pictures are separate transparent poses, with no rig or interpolated 3D geometry. The shipped files are compressed WebP conversions.

| File under `public/images` | Purpose |
| --- | --- |
| `front.webp`, `wrist.webp`, `rear.webp` | Operator, close inspection, pose changes |
| `operator-mobile.webp`, `operator-desktop.webp` | Smaller main menu variants |
| `hangar.webp`, `hangar-mobile.webp` | Empty environment |
| `coast.webp`, `coast-card.webp` | Illustrative coastal monitoring scene. The actual forecast page appears in the case study. |
| `social.jpg` | Original 1200 × 630 browser composition of the artwork, custom emblem and site type |
| `projects/operator.webp` | Local browser capture of the new homepage |

Regenerate the smaller WebPs with `node scripts/images.mjs` after replacing a master. The framing of a replacement character needs to match the normalized positions in `src/data/loadout.ts` and the two anchors in `Home.tsx`. The S monogram, reticles, map schematic and other interface details use custom SVG or CSS. Short interface tones are synthesized with Web Audio after opt-in.

### Generation prompts

**Front, transparent.**

> Use case: stylized-concept. Create a single premium hyperreal full body 3D character render for an original cinematic sci-fi engineer portfolio. Tall portrait frame. TRANSPARENT PNG cutout. One adult masculine athletic tall field engineer, realistic 8-head proportions, standing calmly, full body head to toe, shoulders turned 12 degrees toward viewer's left, visor looking slightly down toward viewer's left, legs planted slightly apart in relaxed asymmetric stance. Arms relaxed at sides, separate hands in black gloves fully visible, no objects held. Strong memorable silhouette. Bespoke angular graphite hard-shell full-face helmet with a sleek glossy black wraparound visor with a thin glowing amber-orange horizontal reflection across the eye line. No visible skin. Compact comms unit. Thick folded charcoal fabric scarf/cowl around neck. Premium near-future field expedition clothing, worn dark slate armored plates over layered technical black fabric, strapped harness, utility belt with pouches, strapped thighs, rugged armored knees and boots, small hard technical backpack peeking above shoulders. Orange detailing sparingly limited to a bright burnt-orange armband on viewer-right upper arm with two white slashes, a few tiny orange status lights, and a very distinctive luminous round orange wrist computer on the outside of viewer-RIGHT forearm, clearly visible to the camera. No weapons, absolutely no guns. Highly detailed lived-in PBR realistic materials, fabric folds and fine stitching, weathered painted metal edge wear. Dramatic cool blue-white rim lighting on the shoulders, helmet and boots from behind, soft directional cool silver front key light strong enough to SEE EVERY detail on the armor, deep rich blacks and amber accents. A stunning sharp high budget video game hero, grounded, industrial, beautiful photographic detail at high resolution. No logos, text, typography, HUD or environment. No floor, no shadow. Fill entire height with the figure, small clear padding above helmet and below feet. Isolated on fully transparent background.

**Rear, transparent, using front as reference.**

> Use case: identity-preserve. Render this same exact original engineer from behind, full rear view from a 15 degree angle, showing the other side of this character and the backpack. Same proportions, scale, feet and helmet fully in frame, tall portrait image with transparent background. Same dramatic lighting and all the same highly detailed equipment, worn material textures, orange armband on their left arm (viewer left from behind). Compact hard dark industrial equipment backpack with recessed vents, straps, communications antenna and a pair of tiny orange status lights. No weapons. Calm stance, hands empty at sides. No text, no logos, no environment. Isolate on fully transparent background.

**Wrist, transparent, using front as reference.**

> Use case: identity-preserve. Change only this original character's pose. The same exact full body engineer head to toe, standing in the same position, same size, all details, materials, orange armband and lighting the same, but now he bows his helmet down slightly to look at his left wrist computer. His forearm on the viewer right is raised horizontally in front of stomach, and other hand is touching the round bright orange glowing wrist instrument there with a gloved index finger. Bright orange dial faces the camera. Warm orange reflected light subtly illuminates the gloves and visor. Realistic anatomy. Keep both boots and top of helmet fully visible. No text, no interface graphics floating in air, no hologram, no new objects, no environment or shadow. Same isolated tall portrait framing with fully transparent background.

**Hangar, opaque.**

> Use case: stylized-concept. Asset type: a widescreen 16:9 full bleed photorealistic cinematic background plate for an original high budget near-future field engineering character menu. An empty dimly lit industrial hangar staging area at blue hour, eye level, large scale with deep perspective. Moody cold bluish gunmetal tones, a dramatic soft luminous pale blue-grey shaft of volumetric light and fog streaming in diagonally from high windows behind the center, subtly revealing floating dust and concrete columns. Symmetrical in composition with center opening into atmospheric bright mist, on outer edges dark silhouetted industrial structures, trusses, vertical steel supports, cables, thin rows of dim orange safety lamps, distant stacks of heavy cargo cases, mostly in shadow. Bottom quarter is the slightly wet dark rough concrete floor in sharp detail catching the soft silver reflections at center, tiny orange reflections and a couple of very worn subtle orange floor line markings receding in perspective. Center floor completely empty and level, no pedestal. Rich charcoal black edges, darker sides left and right, light mist cool steel behind center. Shallow focus, atmospheric, restrained desaturated, cinematic grain, high dynamic range, realistic AAA video game lighting. This is an empty scene. NO PEOPLE, no characters, no vehicles, no weapons, no text, no symbols or logos, no interface, no graphics, no overlays.

**Coastal cover, opaque.**

> Use case: stylized-concept. A cinematic super wide landscape photographic key art banner for a Texas coastal forecasting project. A rugged weather monitoring station on a tall slim lattice metal pylon in choppy coastal waters, scientific instruments, antenna, wind vane, a tiny glowing warm orange warning light at top. Position the pylon on the RIGHT third. A striking swell of dark water with detailed sea spray left foreground, distant flat Texas barrier islands, brooding storm clouds, low sun breaking through off to right. Teal-grey monochrome, cold blue, deep near-black shadows, silver reflections, limited hints of warm gold light near the horizon, evocative film still, photorealistic, professional. 2.2:1 widescreen image, uncluttered. No text, logos, people, UI or other graphics.

## Portfolio evidence

The author supplied the current degree, Less2Close team size, seven Headstarter projects, research and ColorStack roles. The [original portfolio](https://github.com/jeremiahsosa77/web_portfolio/tree/dff268adbb45fc1418db30e3a4bd0f0c02b21a70/src) supports the tutoring count, technical background, athletics and LinkedIn URL. Current Computer Engineering studies supersede the earlier Computer Science entry. No GPA, graduation date, availability claim, student address or speculative certifications were carried over.

The following screenshots of public interfaces were captured in Chrome at 1360 × 765 and compressed to WebP under `public/images/projects`. The screens, logos and underlying projects retain their creators’ rights. Project links describe access restrictions. These captures show publicly accessible pages only.

| Project | Source or review evidence | Screenshot |
| --- | --- | --- |
| Semaphore | [Ensemble storage](https://github.com/conrad-blucher-institute/semaphore/commit/1f12ea41ca1841d0b667cb56da04a4d1f2ca2f46) and [Flare interpolation](https://github.com/conrad-blucher-institute/Flare/commit/3a730696ec4f6cbfed495988c6772f31b69ac96a) | [Flare](https://sherlock-prod.tamucc.edu/flare/south-bird-island) in `semaphore.webp` |
| Playlist Agent | [Python service](https://github.com/jeremiahsosa77/playlist-agent) | [Private alpha entrance](https://playlist-agent-web.vercel.app/) in `playlist-agent.webp` |
| MoveWise | [Prototype](https://github.com/jeremiahsosa77/movewise) | Original diagram only. No public demo verified. |
| Life OS | [Planner](https://github.com/jeremiahsosa77/life-os) | [Sign-in](https://life-os-ruby-mu.vercel.app/) in `life-os.webp` |
| Pitch Lab Athletics | [Coaching platform](https://github.com/jeremiahsosa77/PitchLabz) | [Public prototype](https://pitchlab-coaching.sappy-pig-8554.chatgpt.site/) in `pitchlab.webp` |

## Type and icons

Fontsource distributes Barlow Condensed, Inter and IBM Plex Mono under the SIL Open Font License 1.1. License texts are in the corresponding npm packages and [notices](notices/). Lucide React icons use the ISC license with MIT credits for Feather-derived artwork. GitHub and LinkedIn marks identify links to the respective services. No affiliation is implied.
