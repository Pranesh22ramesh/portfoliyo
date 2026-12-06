# Portfolio and Developer World progress

## Engineering in Motion — 2026-12-06

- Added the machined PR monogram and the four-part processor assembly. Both use original beveled geometry, metal materials and procedural studio lighting. The processor supports assembly, explosion and rotation from keyboard-accessible controls.
- The first screen uses a 47,490 B rendered WebP and the original portrait converted to WebP. The interactive viewer is requested on demand. Only one canvas can be active. Rendering stops when the view settles, leaves the viewport or the document becomes hidden. Reduced motion applies orientation and assembly changes without easing. Unsupported WebGL displays the poster.
- Presented the genuine Twincord sign-in and Bouquet Shop storefront in dimensional CSS device frames. Other projects use labeled architecture illustrations where authentic imagery is unavailable. Resume copies have matching SHA-256 hashes. Existing credential originals and manuscript results remain the source for those sections. LinkedIn blocked automated credential retrieval.
- Fixed a headline overlap, a mobile hero that placed the model too far below the first screen, submerged board traces, and weak text contrast in the paper sections. Cut the render resolution on software GPUs and changed the animation to use elapsed time.
- The live production baseline returned HTTP 200 with release marker `b885a52249437ec28c967bb08343ea27037e87bd`, which matches GitHub `main`. Local build, capture and profiling evidence lives under `artifacts/visual-qa/engineering/`. See [the asset manifest](ASSET_MANIFEST.md) for provenance and regeneration.
- Local production Lighthouse scored 94/100/100/100 desktop and 99/100/100/100 in mobile emulation (performance, accessibility, best practices, SEO). LCP was 0.5 s and 2.0 s. CLS was 0 in both. TBT was 190 ms and 30 ms. Lighthouse did not provide field INP.
- Chromium checked 1440, 1024, 768, 390 and 320 px. All 12 images decoded at each width, with no horizontal overflow, page errors or failed requests. Firefox passed a 390 px layout smoke check. The motion recording shows the PR model rotating and the processor assembling and separating.
- Production build, lint, type checking, 15 Jest tests and all 13 Playwright scenarios passed. The browser suite covers the poster fallback, shared canvas lifecycle and processor controls as well as the existing portfolio and Developer World flows.
- In a short software-rendered processor interaction sample, browser frames averaged about 22 FPS, with 33 ms median and 83 ms p95 frame intervals. Sampled JS heap was 3.0 MB before opening 3D and 12.7 MB after closing it, including the dynamically loaded Three.js code. This is a spot measurement. Long-session memory behavior, hardware-accelerated 60 FPS and physical phone performance remain unverified.
- The references informed composition, lighting and selective use of real-time rendering. See [Arnaud Rocca’s motion system](https://tympanus.net/codrops/2026/03/31/arnaud-roccas-portfolio-from-a-gsap-powered-motion-system-to-fluid-webgl/), [Brice Deguigne’s 3D portfolio](https://tympanus.net/codrops/2026/11/25/brice-deguigne-3d-portfolio/), [Stas Bondar’s motion techniques](https://tympanus.net/codrops/2025/03/25/stas-bondar-25-the-code-techniques-behind-a-next-level-portfolio/) and the [Three.js documentation](https://threejs.org/docs/).

## Final portfolio QA — 2026-12-06

- Replaced the generic portfolio presentation with the “PRANESH: ENGINEER IN MOTION” editorial system: custom PR mark, oversized type, warm paper/obsidian/vermilion palette, asymmetric project showcase, original SVG system graphics, interactive skill map, research diagrams, certificate gallery, and a working contact footer. Kept the previous Developer World available as a separate `/world` route, linked discreetly from the footer; the homepage does not request its game assets.
- The hero combines the supplied portrait with an original drafting-grid/orbit graphic. GSAP/ScrollTrigger animates the introduction and section reveals with cleanup; reduced-motion and constrained-device modes keep the content static/readable. Theme persistence, Resume download, case-study links, skill selection, certificate filtering and fullscreen preview are covered by browser checks.
- Final browser captures are under `artifacts/visual-qa/recruiter/final/`: `desk.png`, `wide-tablet.png`, `tablet.png`, `mobile.png`, `narrow.png`, `full-desktop.png`, `work-desktop.png`, `work-mobile.png`, and `motion-review.webm`. Screens were inspected at 1440, 1024, 768, 390, and 320 CSS pixels. Each viewport had zero horizontal overflow and zero page errors. The full-page image shows all sections and loaded credential/project imagery.
- `npm run build`, `npm run lint`, and `npm run typecheck` passed. Full Playwright E2E passed all 11 scenarios; the recruiter flow checks navigation, isolated game assets, theme persistence, resume download, certificate filtering/fullscreen, case studies and content. Existing Jest coverage passed earlier in this QA pass (15 tests). `git diff --check` found no whitespace errors.
- Local Lighthouse reports: `artifacts/visual-qa/recruiter/final-lighthouse-desktop.json` and `final-lighthouse-mobile.json`. Desktop scored 100/100/100/100 and mobile emulation 98/100/100/100 (performance/accessibility/best practices/SEO). LCP was 0.5 s desktop and 2.4 s simulated mobile; CLS was 0 in both, desktop TBT 0 ms and mobile TBT 30 ms. Lighthouse did not provide a field INP value; no physical iPhone/Android run was available.
- Playwright confirmed the homepage requests no `/world/`, `.glb` or `.hdr` assets. In contrast, the archived WebGL route scored 7 FPS desktop and 13 FPS at mobile viewport in the software-rendered automated environment (worst sampled frame 465 ms desktop / 264 ms mobile). This is a real limitation of that isolated game route in this test setup and does not describe performance on a physical GPU or the main portfolio.
- No deployment was made. The tested build is local; live production mapping was not reverified in this final pass. `dist/resume.pdf` was synchronized with `public/resume.pdf` earlier in the task; avoid overwriting it with a stale export.
- Design research informed a coherent personal identity, editorial scale, precise motion and custom graphics rather than copying reference work. Sources reviewed: [Stefan Vitasović case study](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/), [R—K ’26](https://tympanus.net/codrops/2026/04/07/r-k-26-the-thinking-and-code-behind-a-portfolio-led-by-presence/), [Corentin Bernadou](https://tympanus.net/codrops/2026/03/05/inside-corentin-bernadous-portfolio-swiss-inspired-layouts-webgl-geometry-and-thoughtful-motion/), [Jonas Reymondin](https://tympanus.net/codrops/2026/03/16/jonas-reymondins-portfolio-reclaiming-the-ui-eye-through-systems-code-and-pixel-motion/), [GSAP context documentation](https://gsap.com/docs/v3/GSAP/gsap.context%28/), and [ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/).

## Recruiter-first portfolio

- The main route is an editorial portfolio with a real portrait, Resume, work, internships, technical skills, research, certification previews, awards and contact. The optional game and its existing asset loaders live at `/world`. The production baseline for the redesign was game release `3826d13` on Vercel project `pranesh_portfolio`, built from `main`.
- Corrected the degree period to 2023–2028 and retained 7.18/10. Added SQL Server. The professional site and regenerated Resume show the past JAC MediaLand and Twincord internships. The excluded defect prediction project has no public route. The local JAC completion letter supports the May–November 2026 dates.
- Preserved the package-risk manuscript results by evaluation protocol. The paper is a manuscript with publication unconfirmed. The chart uses its reported values.
- The Certificate Generator image and link show the hosted sign-in. The Bouquet Shop image shows the original storefront from repository revision `4c2fc33`, rendered locally with external requests blocked. Its GitHub homepage URL returns a deployment 404, so the public repository is linked. Public dashboard access and authentic images or demos for the remaining projects were unavailable. Available credential originals have small gallery thumbnails and separate fullscreen pages. LinkedIn restricted automated access.
- Motion uses CSS entrance and scroll animations, an opt-in native page transition where supported, and a fine-pointer effect on the hero link. Reduced-motion removes these effects. The professional homepage requests no world assets.
- Build, TypeScript, ESLint, 15 Jest tests, and 11 Playwright scenarios passed. Chrome desktop, tablet and phone-size screenshots and Lighthouse reports are under `artifacts/visual-qa/recruiter`. Preview the production build locally with `npm run build` then `npm run start`.
- Local production Lighthouse measured 100/100/100/100 on desktop and 98/100/100/100 with mobile throttling (performance, accessibility, best practices, SEO). LCP was 0.53 s and 2.41 s, respectively, with CLS 0 in both runs. A short automated scroll sample reached 144 FPS in Chrome and 143 FPS in Firefox on the desktop test machine. Physical phone performance and field INP remain unmeasured.

## Licensed asset reference street

- Audited the live application in Chrome and Vercel logs. Production served `3826d13`, with the original 39 kB roadster GLB loading as designed. The local baseline also loaded the roadster. The preceding renderer created the people, dog and foreground tree from in-engine geometry.
- Replaced the player and five nearby residents with three licensed skeletal models. Added a skinned dog, a modeled tree, a paved PBR road strip and a daytime HDRI. The rest of the town still uses the previous assets while the reference street is evaluated. See `ASSET_MANIFEST.md` for the source and license of each asset.
- Pruned unused animation buffers and resized large maps. The assets load after game startup, and ground materials and HDRI are reserved for hardware rendering. The existing low-detail models serve as the distant view and fallback.
- A first screenshot exposed a rig normalization bug. Animated figures were almost invisible despite successful GLB requests. The fix updates the skeleton matrices before calculating model height. Final comparisons are under `artifacts/visual-qa/asset-benchmark`.
- This checkpoint was reviewed locally as a reference street. The larger vehicle, building and wildlife asset replacements remain pending.

## November portfolio and town revision

- Set the CGPA to 7.18/10 and corrected the public Resume and IT Park to show the past JAC MediaLand and Twincord internships. Removed the incorrect employment entries and the project impact figures that could not be substantiated.
- Used the local `PackageRisk_Manuscript.pdf` that matches the requested title. The similarly named DOCX has a different title. The Research Center shows dataset size, model architecture, protocol-specific results, within-package concordance and study limitations. The older GitHub repository is identified separately. Publication status remains unconfirmed. Automated access to the LinkedIn profile was blocked.
- Added original Three.js geometry for the central bridge ribs, civic arches, Project Lab roof monitors, Garage façade trim and curb drains. Refined tree canopies, added five residents and made the Field Phone link to projects, contact and settings. Added a cockpit camera option for driving. No third-party assets or licenses were added.
- Fixed the bridge water-depth regression. The car can cross the river using a bridge without stalling.
- The character, animal and vehicle models still need the detailed replacement assets requested in the brief. The visual upgrade focuses on selected landmarks and foliage. The complete playable scene, browser checks and captures use the existing renderer and world systems.
- Local captures for this checkpoint and the production baseline are in `artifacts/visual-qa/november-revision`.

The production build, TypeScript checks, lint, 15 unit tests and all 10 Playwright scenarios passed. Chrome captured the production baseline and the revised local build at desktop and mobile sizes. The capture tour opened all ten destination panels and both interiors without browser errors. The published baseline reported commit `3826d13`.

| Local Chrome sample at spawn | FPS | p95 frame | LCP | CLS | JS heap |
| --- | ---: | ---: | ---: | ---: | ---: |
| Intel UHD desktop | 4 | 486 ms | 1.51 s | 0 | 15 MiB |
| Intel UHD with mobile viewport | 33 | 69 ms | 4.50 s | 0 | 20 MiB |
| SwiftShader with 4× CPU throttling | 4 | 257 ms | 7.82 s | 0 | 18 MiB |

The earlier local desktop sample reached 32 FPS. Performance varied during these short captures. The final samples fall short of the desktop and software targets. INP and physical phone performance remain unmeasured.

## Vehicle impact and water response

- Vehicle impacts now reduce condition according to entry speed. The HUD offers repair, and a camera jolt and visible body scuffs mark stronger crashes.
- The river and pond accept the player's car. Water slows and stalls it, adds a surface ripple, and returns the car to the entrance after sustained submersion. A recover button is available immediately.
- Moving pedestrians and ground animals receive collision clearance from the player's car and move away when it approaches. Gameplay remains non-graphic.
- The existing collision and water simulation is kinematic. This update does not include a rigid-body physics engine, body deformation, ragdolls, swimming, or a full environment art rebuild.

Local production checks passed with 15 Jest tests, build, TypeScript, lint, and the 10 browser scenarios after correcting the directory return path in its test. Chrome at spawn measured 140 FPS on Intel UHD desktop, 144 FPS with a mobile viewport on the same GPU, and 22 FPS on SwiftShader with 4x CPU throttling. These are short browser samples; physical mobile hardware and sustained memory behavior remain unmeasured.

## City driving and on-foot exploration

- Added walking, running, sprinting, jumping, ground collision, and a third-person orbit camera. Keyboard and touch controls support both driving and on-foot play.
- Added six traffic cars on four lane loops. Traffic uses the same signal phases as the visible lights, yields to nearby obstacles, and blocks the player and roadster. A simpler mesh is used on software renderers.
- Added the Garage showroom, Research Gallery, and a walkable pond lookout with an approach path and a trail steward. Leaving an interior restores the outdoor vehicle and player state. Sidewalk pedestrians yield and turn toward nearby players.
- Added a field phone with four optional GPS missions. Local storage preserves completed missions. Recruiters can open all ten destination panels and the Resume directly from the HUD.
- Verified the previous production page served `78403ba`, so the unchanged opening view was reproducible on the deployed commit. The GitHub-listed Certificate Generator sign-in returned 200. The Bouquet Shop deployment returned 404, so its project retains the GitHub repository link.
- Captured matched desktop and touch viewport screenshots before and after, plus the interiors and phone, in `artifacts/visual-qa/city-drive`. Passed the production build, TypeScript, lint, 14 Jest tests, and 10 Playwright scenarios. The desktop and touch tour opened the game and phone without document scrolling. The desktop tour also opened all ten district panels and both interiors.

The art uses stylized geometry with an original Roadster GLB. Traffic uses lane rules, pedestrians use short patrols, and movement uses kinematic collision. Physical phone performance, battery life, and sustained memory use were outside the measured browser runs.

## Full-screen game and deployment correction

- [x] Audited production before the change. GitHub contained the roadster update and a retry, but neither had a Vercel status. The public site still exposed the old scrolling Recruiter Mode and returned 404 for the roadster GLB. The last publicly confirmed successful Vercel commit was e94c166. These observations establish a deployment gap. The reason Vercel missed the later GitHub pushes requires authenticated project logs.
- [x] Replaced the scrolling home layout with a fixed full-viewport game. Reused the ten destination panels for all existing content. Added an in-game search directory, Resume view and download, project case studies, and credential previews. Preserved old hashes and standalone deep links, WebGL recovery, and an internally scrolling no-script directory.
- [x] Replaced the old straight route with a connected lane graph and shared collision checks. Added mapped buildings, park, pond, waypoints, remaining distance, and arrival indicator.
- [x] Added sloping foothills, a landscaped river walk, bridge lanterns, flower beds, and an observatory roof. Moved ambient walkers onto sidewalks and checked their movement against solid terrain. Preserved the existing Roadster GLB, photos, character rigs and dialogue.
- [x] Captured the old production layout and the new local build. Screenshots are in `artifacts/visual-qa/full-screen`.
- [x] Added tests for no document overflow at four viewport sizes, the full-screen Resume panel, directory fallbacks, modal case studies and credential previews, and GPS clearance across all parking bays.

Final QA: production build, lint, TypeScript, eight Jest and eight Playwright scenarios passed. Firefox also passed in-game search and document containment. The ten-destination screenshot tour reported no browser errors.

| Chrome at spawn | FPS | p95 frame | Controls ready | JS heap |
| --- | ---: | ---: | ---: | ---: |
| Intel UHD desktop | 144 | 7 ms | 822 ms | 16 MiB |
| Intel UHD touch emulation | 144 | 7 ms | 867 ms | 19 MiB |
| SwiftShader with 4x CPU throttling | 25 | 42 ms | 3.06 s | 19 MiB |

The browser reported 376 kB at spawn. Distant terrain detail was reduced for software rendering. The throttled benchmark remained under 30 FPS. Physical mobile devices and long-session memory were not measured. Art is still stylized 3D game art.

## Roadster and neighborhood detail pass

- [x] Compared the deployed and local river-town baseline in Chrome at matching viewpoints and visited all ten destinations.
- [x] Authored and loaded a 39 kB Roadster GLB with a curved body, roof, glazing, reflective paint and a generated normal texture. Reworked wheels, mirror mounts and vehicle lean. The built-in mesh remains available if the GLB cannot load. Regenerate with `node scripts/build-world-assets.mjs`.
- [x] Rebuilt the detailed character geometry into a single skinned mesh per character with weighted arms and legs. Nearby rigs are created on demand and culled against the camera bounds; distant characters use simpler geometry. Added twelve neighbors with roles, sidewalk activity and individual walk-up dialogue.
- [x] Added cafe furniture, parasols, planters, fences, balconies and bicycle frames. Expanded tree silhouettes, added animated pet tails and directional glints on the water, and retained the existing river, bridge, park and road layout.
- [x] Added a photo zoom control, a less obstructive title while playing, a compass indicator, and updated dialogue styling. Fixed the roof overlap and headlights identified in the close-ups.
- [x] Changed visible labels to Resume. Checked the public PDF and integrated the missing paper presentation award. The site retains 7.18/10 CGPA, the past JAC MediaLand and Twincord roles, credential previews, portfolio links, leadership and contact.
- [x] No new third-party asset licenses. The GLB, shaders, normal and reflection textures and other scene additions are original. Retained the user-provided certificate artwork as before.

Final production build, lint, type checks, seven Jest tests and seven Playwright scenarios passed. The browser captured all ten destinations and the roadster close-up on the final build. No page or console errors were captured in the tour.

| Chrome at spawn | FPS | p95 frame | Controls ready | JS heap |
| --- | ---: | ---: | ---: | ---: |
| Intel UHD desktop | 144 | 7 ms | 1.26 s | 16 MiB |
| Intel UHD touch emulation | 144 | 7 ms | 0.76 s | 16 MiB |
| SwiftShader, 4x CPU throttling | 27 | 42 ms | 3.05 s | 14 MiB |

Resource transfer was about 470 kB. Relative to the river-town baseline of 417 kB, the increase includes the new GLB and its lazy loader. The software simulation remained below 30 FPS even with adaptive rendering. Physical mobile performance, battery consumption and long-session memory remain unmeasured.

See `artifacts/visual-qa/film` for before and after captures. The quality is still stylized game art, with procedural architecture and animals. Neither film-level richness around the entire map nor physical device performance is established. LinkedIn restricted automated access. Initial QA ran against a local production build.

## River town visual upgrade

- [x] Captured the deployed baseline and latest local baseline in Chrome at matching viewpoints. Recruiter and mobile baseline captures matched visually. Desktop and park captures differed slightly due to animation timing. Walked the browser through all ten named destinations using fast travel and opened each corresponding host panel.
- [x] Created distinct facades with painted storefronts, trim, shutters, windows, porticoes and signs. Added curbs that stop at intersections, bridge balustrades, bay markings, planters, a shelter and landscaped riverbanks. Reworked the park fountain, added shoreline stones and extended the terrain beyond the road boundaries.
- [x] Reshaped and detailed the hero car and parked cars. Added a visible cabin, seats, dashboard, steering wheel, rear details and spoked wheels. Added layered character and pet models with jointed limbs, wardrobe and facial features.
- [x] Added a gradient sky, soft contact shadows, ground headlight beams, material grain and animated water with bank foam and dusk tint. Polished the HUD, typography, destination indicator, photo framing, mobile controls and recruiter panels.
- [x] Fixed a stale destination interaction immediately after fast travel, curb strips over intersections, an unsupported park sign and oversized nighttime headlight shapes.
- [x] Retained the existing driving simulation, map, GPS, passport, settings, audio, photo mode, persistence, fallback and professional routes. Checked the public resume for 7.18/10 and both internships. Corrected broken punctuation in some portfolio and world labels.
- [x] Scene assets are original geometry, shaders and a generated sign atlas. No new third-party art, textures or recordings. Character articulation uses a hierarchy of rigid model parts.
- [x] Production build, lint, type checks, 7 Jest and 6 Playwright checks passed. Browser captures reviewed at spawn, garage, university, park, on foot, at night and at a phone-sized viewport. No browser errors in the final capture tour. Screenshots are in `artifacts/visual-qa` and can be reproduced with `node scripts/capture-world.mjs`.

Final Chrome measurements at spawn, after adaptation:

| Setup | FPS | p95 frame | Controls ready | JS heap sample |
| --- | ---: | ---: | ---: | ---: |
| Intel UHD, 1280 x 720 | 144 | 7 ms | 943 ms | 14 MiB |
| Intel UHD, 390 x 844 touch emulation | 144 | 7 ms | 817 ms | 16 MiB |
| SwiftShader with 4x CPU throttling | 26 | 49 ms | 3.12 s | 15 MiB |

The browser reported about 417 kB of resource transfers. The final distance and quality changes improved the software result from 20 FPS in the previous art pass to 26 FPS. The earlier baseline measured 28 FPS under the software simulation. The final version remains short of the 30 FPS goal in that test. Software startup and frame times vary significantly while the scene compiles.

The river-town build was later deployed as e94c166. Unverified areas include physical phone performance, battery and GPU-memory use, sustained play sessions, and exhaustive animation and collision inspection. The art remains low-poly and uses procedural geometry and materials rather than imported GLB assets, normal maps, or skinned facial rigs.

## Scope delivered

- [x] Reconciled the public GitHub profile, repository sources, supplied résumé, certificates and internship updates. Used CGPA 7.18/10 and both past internship roles. Removed unsupported percentages and publication claims. Added verified public source links and distinguished source evidence from measured outcomes.
- [x] Built an original 3D town with ten destinations, roads, sidewalks, bridges, parked cars, bicycles, traffic signals, lights, parks, vegetation, a river, pond, animated fountain and moving clouds.
- [x] Implemented a drivable supercar with acceleration, braking, reverse, steering and collisions. Added parking, a walking avatar, vehicle entry and exit, camera, keyboard and mobile touch controls.
- [x] Added hosts at all ten destinations, ambient pedestrians, animated pets and wildlife, distance-based activity and scripted interactions. Included a hidden bench and park secrets.
- [x] Added minimap, speedometer, road GPS, fast travel, reset, skippable intro, tutorial and pause panels.
- [x] Added preferences, paint, day and night, local passport stamps, photo controls and PNG downloads. Engine and environmental audio start muted.
- [x] Added independent HTML Recruiter Mode, search, section links, four public project case studies, seven credential previews, available issuer links, profile, privacy-safe PDF résumé, leadership, email contact, SEO and social card.
- [x] Limited render scale and visible activity on slower systems. Paused drawing when backgrounded, offscreen or reading a panel. Added context loss recovery and a Recruiter Mode path for unsupported WebGL.
- [x] Kept Next.js and Vercel compatibility. Updated Next.js to a patched release, removed the external chat service dependency and retained its route with scripted responses. All 3D models and sounds are original procedural assets. Credential artwork is the issuers’ material, drawn from user-supplied sources.

## Verification

- Production build, lint, type checks and all seven Jest tests passed. Production dependency audit reported zero known vulnerabilities.
- All six Playwright scenarios passed against the final production build. Coverage includes HTML with JavaScript disabled, desktop driving, braking, vehicle entry and exit, GPS, fast travel, NPC interaction, passport, audio toggle, settings persistence, photos, touch input and overlap checks, recruiter search, credential fullscreen, résumé, invalid routes, intro skip and WebGL recovery.
- Firefox smoke checked 3D startup and Recruiter Mode search. Reviewed desktop, mobile, résumé and credential renders.
- Corrected invalid résumé MIME and missing social art, mobile HUD overlap, adaptive-resolution flicker, a missing favicon request, and unnecessary draw calls.

## Performance

Local production build, Chrome headless. First controls ready is measured from navigation. Frame times are for a settled 2.5 second sample at the spawn point.

| Setup | FPS | p95 frame | Controls ready | Draw calls | JS heap sample |
| --- | ---: | ---: | ---: | ---: | ---: |
| Intel UHD, 1280 x 720 | 144 | 7 ms | 577 ms | 71 | 12 MiB |
| Intel UHD, 390 x 844 touch emulation | 144 | 7 ms | 630 ms | 39 | 17 MiB |
| SwiftShader with 4x CPU throttling | 28 | 42 ms | 2.77 s | 56 | 13 MiB |

Resource transfer was approximately 402 kB, as reported by the browser. The software renderer adapted to 0.33x render scale and remained below the 30 FPS target. Short snapshots do not establish battery use or long-session memory stability.

## Remaining limits

- Mobile viewport tests ran on desktop hardware. iPhone Safari and physical budget Android performance, battery usage, long-session memory behavior and a live Vercel build remain unmeasured.
- GitHub sources were accessible. LinkedIn blocked automated access to its media. Local certificate files supplied the previews. Public Oracle and Simplilearn holder verification links were unavailable. The Infosys QR contains the student identifier and was removed from its public preview.
- The Certificate Generator has a public sign-in screenshot. Its authenticated pages require a Twincord account. Bouquet Shop’s hosted URL returned 404. The other projects lack supplied screenshots or verified public demos.
- Research content describes prototypes. Independent outcome measurements and publication evidence were unavailable. Some animation paths and scenery interactions were checked in screenshots or simulation. Audio verification exercised controls, not sound output through physical speakers.
