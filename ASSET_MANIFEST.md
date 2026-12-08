# Portfolio asset manifest

## Arcade journey

| Served file or source | Origin | Use |
| --- | --- | --- |
| `public/journey/karur-rooftops.webp` | Original scene generated with the built-in image tool | Opening panorama |
| `public/journey/karur-rooftops-mobile.webp` | Cropped from the original rooftop scene | Opening panorama on phones |
| `public/journey/campus-at-dawn.webp` | Original scene generated with the built-in image tool | Education and experience checkpoint |
| `public/journey/software-lab.webp` | Original scene generated with the built-in image tool | Selected work checkpoint |
| `public/journey/research-observatory.webp` | Original scene generated with the built-in image tool | Research checkpoint |
| `public/journey/runner-sprite.webp` | Five raster poses composed from the original portfolio avatar | Idle pose and four running frames |
| `public/fonts/silkscreen-bold.woff2` | [Silkscreen](https://fonts.google.com/specimen/Silkscreen), packaged with its SIL Open Font License | Display type |

The scenes were generated with the following prompts, then compressed to WebP.

### Rooftop

> Asset type: full-bleed 16-bit pixel art background for a side-scrolling professional portfolio. Original scene, inspired by the textile town of Karur in Tamil Nadu at blue hour: a quiet rooftop terrace with a low blocky parapet, distant hills and layered South Indian rowhouses with warm windows and sloping red tile roofs, low water tank silhouettes and a line or two of overhead cables. On the far right, a compact open-air coding desk with a small glowing mint-green CRT and warm desk lamp, drawn as part of the terrace. A small pale moon in upper right behind mauve pixel clouds, sparse blocky stars. Strict authentic hand-pixeled late-1990s 16-bit style, visible square pixels, crisp stepped silhouettes, selective dither, markedly beautiful lighting and believable scale. A wide 16:9 landscape crop, horizontal side view with gentle isometric detail on rooftops. Rightmost two thirds carry interest. Left third is quiet ink-purple empty sky with very faint distant skyline, for real website text over it. Lowest 10 percent near-black purple blocky platform edge with no lettering, mid foreground useful as a walkable-looking roof ledge without a player. Palette deep aubergine midnight and layered violet-blue, accents warm sandstone peach and mint. The work is scenic illustration only. No text, no logos, no letters on screens, no characters, no watermark, no UI, no fake interface. Preserve deliberately hard pixel edges.

### Campus

> Asset type: original pixel-art background for an education checkpoint in a developer portfolio. A quiet South Indian engineering campus courtyard just before sunrise, imagined rather than a depiction of a named campus. Widescreen side-on 16-bit arcade scenery with visible hard stepped square pixels and restrained dither. Right half: a low red-tiled academic building with a veranda and softly lit windows, silhouettes of palms, a small outdoor staircase and bicycle rack, distant hills and warm lavender dawn in the sky. The scene feels grounded in Tamil Nadu. Left third dark aubergine shaded courtyard and subtle masonry, simple and low detail to hold HTML text. Framing for a shallow horizontally cropped chapter banner, so place the signature windows and steps at mid-height. Deep plum, subdued lavender and warm brass window lights, a few soft mint details. Authentic 1990s pixel scenery, polished cinematic lighting, stylistically continuous with a dark pixel arcade portfolio. No characters, no logos, no text, no typography, no watermark, no interface mockup.

### Software lab

> Asset type: original widescreen 16-bit pixel landscape for a portfolio chapter about software projects. A nighttime campus electronics and software lab imagined as a side-on arcade scene. Right half with a warm desk lamp over an engineering workbench, original gray and teal CRT monitors with abstract green horizontal lines, drawers of electronics, soldering tools, shelves with a few chunky mauve equipment silhouettes, rich 1990s pixel art, selective dithering, steps on all outlines. A big industrial window on the right shows the hazy violet roofs and low hills of a South Indian textile town at dusk. Horizontal composition with a row of work surfaces, straight upper edges and subtle stepped architecture. Leave left half dark violet and calm for an HTML title overlaid later, with soft shadows and no bright focal point there. Deep midnight aubergine and slate-violet, warm amber and lime green light. Cohesive, carefully hand-pixeled, rich lighting, high resolution, wide 16:9. Scene only, no human, no text, no words, no UI, no logos, no symbols pretending to be letters, no watermark.

### Research observatory

> Use case: stylized-concept. Asset type: full-bleed scenery for the research checkpoint in an original personal portfolio that scrolls like a 16-bit platform game. Draw a South Indian hilltop research observatory at blue hour, seen from the side as a continuous walkable scene. A modest observatory dome with a large angled telescope and a small analog computer station with glowing teal screens occupy the right third. Stepped blue silhouettes of the Western Ghats and scattered house lights in a quiet Tamil Nadu valley behind it. A dark courtyard and low warm stone parapet run along the bottom edge. Use crisp, visibly square hand-placed pixel clusters, restrained 1990s dithering, dark indigo and aubergine with deep teal, lilac and amber highlights. Original artwork throughout. Wide landscape framing, with identifiable architecture and teal lighting on the edges because a real HTML information card will cover much of the center. Use clear stepped silhouettes and selective detail so the image still reads on a narrow crop. Scenery only, no characters, no words, no letters or logos, no legible monitor content, no user interface, no borders, no watermark.

## Portfolio images and archived Engineering in Motion assets

| Served file or source | Origin | Transfer size | Use |
| --- | --- | ---: | --- |
| `public/images/sculpture-mark.webp` | Original render from `components/portfolio/sculpture-engine.ts` | 47,490 B | Machined graphite plaque with beveled PR lettering, screws and a metal rim |
| `public/images/sculpture-processor.webp` | Original render from the same procedural model source | 38,494 B | Exploded processor, with an engraved heat spreader, die, substrate and routed board |
| `public/images/portrait-folio.webp` | Resized and encoded from the owner-provided `public/images/pranesh.jpg` | 25,624 B | Hero portrait |
| `public/project-images/certificate-generator/sign-in.webp` | Genuine public Twincord sign-in capture | 24,198 B | Featured project and case study |
| `public/project-images/bouquet-shop/storefront.webp` | Genuine local render of the owner's Bouquet Shop repository | 59,306 B | Selected work and case study |

The archived models are generated in the viewer from beveled Three.js geometry and share a procedural studio reflection map. They require no external GLB, HDRI, decoder, or texture download. Only the two WebP posters are needed to display the scenes. The live viewer is loaded on request, with one active canvas, on-demand frames and a lower render resolution on known software GPUs. The new models and lighting are original project assets, with no new third-party asset licenses.

Regenerate the archived posters with `node scripts/render-sculpture-posters.cjs http://localhost:3000/` against a running local build of `b964898`.

## Developer World

The reference street runs from the Southbank spawn toward the central bridge. It replaces selected characters, the foreground tree and the roadway surface. The Riverside Park dog uses the same import pipeline. Triangle counts come from the GLB primitive index accessors. Sizes describe files served by the app.

| Served file | Source and author | License | Geometry and textures | Use |
| --- | --- | --- | --- | --- |
| `public/world/street/resident-hoodie.glb` | [Hoodie Character by Quaternius](https://poly.pizza/m/gKLBoRsyKe) | CC0 1.0 | 6,206 triangles, material colors, 6 clips, 928,148 B | Player and one Southbank resident |
| `public/world/street/resident-man.glb` | [Man by Quaternius](https://poly.pizza/m/HMnuH5geEG) | CC0 1.0 | 1,852 triangles, material colors, 4 clips, 349,976 B | Security guard and Garage guide |
| `public/world/street/resident-woman.glb` | [Animated Woman by Quaternius](https://poly.pizza/m/nIItLV9nxS) | CC0 1.0 | 6,108 triangles, material colors, 6 clips, 914,516 B | Project Lab guide and Southbank resident |
| `public/world/street/twisted-tree.glb` | [Twisted Tree by Quaternius](https://poly.pizza/m/7PDBpElkQr) | CC0 1.0 | 9,600 triangles, three 512×512 textures, 1,251,744 B | Foreground tree outside Project Lab |
| `public/world/street/dog.glb` | [Dog by Quaternius](https://poly.pizza/m/2kUk0QqpCg) | CC0 1.0 | 3,604 triangles, one 512×512 atlas, 4 clips, 277,340 B | Byte in Riverside Park |
| `public/world/street/asphalt-diffuse.jpg`, `asphalt-nor_gl.jpg`, `asphalt-rough_ao.jpg` | [Asphalt 02 by Rob Tuytel, Poly Haven](https://polyhaven.com/a/asphalt_02) | CC0 1.0 | Three 512×512 JPEG maps, 296,780 B total | Albedo, tangent-space normal, and roughness with occlusion detail on the Southbank road strip |
| `public/world/street/daylight.hdr` | [Mall Parking Lot by Sergej Majboroda, Poly Haven](https://polyhaven.com/a/mall_parking_lot) | CC0 1.0 | 512×256 RGBE, 386,473 B | Environment light and Roadster paint reflections on hardware rendering |
| `public/world/river-roadster.glb` | Original project model generated by `scripts/build-world-assets.mjs` | Existing project terms | 1,588 triangles, material colors, 39,124 B | Existing player-car body, roof and glass |

The street GLBs are repacked by `scripts/optimize-street-assets.py`. It retains the locomotion and interaction clips, removes unused animation buffers and resizes embedded maps. The HDRI uses area resampling of the original linear values in OpenCV. Character instances share their source geometry and use separate skeletons. The tree and characters switch to lightweight geometry outside the near range. The asphalt and HDRI are skipped on the software renderer.
