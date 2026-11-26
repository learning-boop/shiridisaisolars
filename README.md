# Shri Shiridi Sai Solar — website redesign

Premium single-page site with a cinematic hero of real drone footage that plays as you scroll, and an interactive 3D "how solar works" model.

**Stack:** React 19 + Vite · React Three Fiber + Three.js + Drei · @react-three/postprocessing · GSAP ScrollTrigger · Lenis · Tailwind CSS v4

```powershell
npm install
npm run dev      # http://localhost:5180
npm run build    # production build in dist/
```

## Where things live

| Path | What |
|---|---|
| `src/data/site.js` | **Every business fact** (contacts, services, prices, subsidy, FAQ, stats, projects, testimonials). Edit content here only. |
| `src/sections/` | Page sections, in page order in `src/App.jsx`. In order: Hero (with `HeroSavingsCard`), `TrustMarquee`, `ServicesBento`, `WhySolar`, `EnergyDay` (interactive day-to-night energy scene), `Process` (pinned horizontal journey on desktop), Calculator, Subsidy, Projects, Testimonials, About, FAQ, `CtaBand`, Contact | `ServicesBento` ("Our solutions") shows three solution cards plus subsidy and maintenance cards; the earlier bento grid is kept in `ServicesBentoClassic.jsx`. `WhySolar` ("Why go solar now") follows the client's mockup: a house photo on the left that fades into the page (`/media/photos/solar-home-inverter.webp`, the client's render with an inverter and battery on the wall), with energy animated along the photo's own yellow cable from the inverter to the battery (`WIRE`, `INVERTER` and `BATTERY` in that file are in the photo's pixel coordinates, so update them if the photo changes), an 85% dial card, a "Paid back in ~4.8 yrs" pill, and subsidy and lower-bill cards (below the photo on phones and tablets, so the inverter and battery stay visible), then the heading, two buttons and a three-item trust row on the right. The figures come from the calculator's example ₹3,000 bill. Earlier versions are in `asset-sources/` (`WhySolar.portrait-photo.jsx.txt`, `WhySolar.illustration.jsx.txt`, `WhySolar.photo-collage.jsx.txt`, `WhySolar.charcoal-dial.jsx.txt`, `WhySolar.navy-stats.jsx.txt`) and `WhySolarClassic.jsx`. Decorative shapes (circles, rings, dashed rings, dot grids, half/quarter circles, triangles, plus signs, squiggles, a sun, rounded squares) come from `src/components/ui/Shapes.jsx`: each section drops in `<Decor set="…" />`, and the arrangements live in `SETS` there. Phones show one small corner accent per section. `Process` ("Your solar journey") is a timeline: on desktop it pins and the six steps slide along a rail that fills as you scroll; on phones it is a vertical timeline. Step tags are in `TAGS` and the header facts in `FACTS` in that file; the earlier version is saved as `asset-sources/Process.before-redesign.jsx.txt`. `Calculator` keeps the same formula (`src/lib/calc.js`) with a new layout: quick bill chips, property-type cards, the recommended system with panel blocks, a payback ring over the panels' 25-year life, savings tiles (25-year figure at today's tariff), a subsidy/cost bar and an 'included' checklist; the earlier version is saved as `asset-sources/Calculator.before-redesign.jsx.txt`. `Subsidy` shows a ring badge with the maximum subsidy, the three amounts as a rising bar chart, the five application steps as a track, and eligibility/documents cards (all from `subsidy` in `site.js`); the unsupported "Most popular" label became "Maximum subsidy". The earlier version is saved as `asset-sources/Subsidy.before-redesign.jsx.txt`. `Projects` shows each installation as a case study built only from its numbers in `site.js` (subsidy donut, cost bar, monthly/yearly savings, approximate payback), with service areas as two drifting rows of chips; the earlier version is saved as `asset-sources/Projects.before-redesign.jsx.txt`. `Testimonials` is a continuously scrolling strip of review cards (pauses on hover; still for reduced-motion visitors), each with the quote, a highlight from it, the customer and their project size; add entries to `testimonials` in `site.js` and they join the strip. No star ratings are shown because none are stated. Earlier versions are saved as `asset-sources/Testimonials.before-redesign.jsx.txt` and `asset-sources/Testimonials.featured-quote.jsx.txt`. `About` has a photo collage (illustrative renders, swap for the team's own photos) with the logo in a ring badge, a stats strip, mission/vision cards, numbered values and certification tiles; the earlier version is saved as `asset-sources/About.before-redesign.jsx.txt`. `FAQ` adds topic tabs with counts, a search box, numbered accordion answers and a sticky "ask an expert" card; questions still come from `faqs` in `site.js`. The earlier version is saved as `asset-sources/FAQ.before-redesign.jsx.txt`. `Contact` keeps the same WhatsApp-with-email-fallback form (now with a property-type choice and field icons) beside a "what happens next" strip, contact cards and a live "Open now / Closed now" badge worked out from the hours in IST; the earlier version is saved as `asset-sources/Contact.before-redesign.jsx.txt`. The footer (`src/components/layout/Footer.jsx`) has brand + certifications, Explore and Solutions links, contact rows with icons, service-area chips, a faint brand line and a back-to-top button; the earlier version is saved as `asset-sources/Footer.before-redesign.jsx.txt`. The header (`src/components/layout/Header.jsx`) keeps its 40px info strip + 74px bar at the top (the hero is laid out against those heights), shows a live open/closed dot (`src/hooks/useOpenNow.js`, also used by Contact), becomes a floating glass bar once you scroll, highlights the section in view, and has a numbered navy menu on phones/tablets; the earlier version is saved as `asset-sources/Header.before-redesign.jsx.txt`. `TrustMarquee` (under the hero) is a navy band with a fixed "Trusted & certified" label and an endless row of icon chips built from `stats` and `certifications`; the earlier version is saved as `asset-sources/TrustMarquee.before-redesign.jsx.txt`.
| `public/media/photos/` | Aerial stills from the hero clip, used in the services grid. Replace them with the company's own project photos. |
| Unused alternatives | `Solutions.jsx`, `StatsBand.jsx` and `HowItWorks.jsx` + `three/HowScene.jsx` (the earlier 3D explainer) are no longer on the page but kept for reference. |
| `src/components/ScrollFrames.jsx` | Hero: real drone footage scrubbed by scroll (frames in `public/media/hero`) |
| `src/three/HeroScene.jsx` | Alternative real-time 3D hero, shown only with `?hero=3d` |
| `src/three/HowScene.jsx` | Interactive diorama for "How solar works" |
| `src/three/House.jsx`, `SolarArray.jsx`, `Landscape.jsx`, `EnergyFlow.jsx` | House, panels, garden and energy particles |
| `src/three/real/` | Realism layer: HDRI sky (`SkyEnvironment`), photo-textured materials (`useRealMaterials`), trees (`Foliage`), grass (`Grass`), shrub models (`Shrubs`), post-processing (`Effects`) |
| `public/assets/` | Web-ready sky, textures and models (about 4 MB) |
| `scripts/` | Download and convert the Poly Haven assets |
| `src/lib/calc.js` | Savings calculator (same formula as the current live calculator) |

## Brand

- **Colours** are taken from the company logo and the current shiridisaisolars.com stylesheet, and defined as theme tokens in `src/index.css`:
  - `sun` — yellow `#eab308`, the main action colour.
  - `solar` — blue `#1e40af` / `#1e3a8a`, with `solar-950` `#0b1f4d` for dark sections.
  - `leaf` — green `#16a34a`, used for WhatsApp and eco touches.
  - `alert` — red `#dc2626`, for the subsidy badge.
- **Font:** Inter, as on the current site.
- **Logo:** rebuilt from the site's logo file. The original is a 540 KB Canva SVG wrapping a raster image; it is now web images in `public/brand/`:
  - `logo-full.webp` (77 KB), the stacked logo.
  - `logo-mark.webp` (22 KB), the sun and rooftop icon.
  - Favicons.
  - If the company has the original vector or high-resolution logo, drop it into `public/brand/` with the same names.

## Hero

- **Layout (cube slider):** full-screen photo slides with left-aligned copy, a row of four benefits along the bottom, and a 3D "cube" turn (0.7 s) between slides every 4.5 seconds. The header is transparent over it (white logo and links) and becomes the white glass bar once you scroll. Slides are set in `SLIDES` at the top of `src/sections/Hero.jsx`:
  1. "Energy That Moves You." over `media/photos/home-aerial-golden.webp`, with the subsidy badge.
  2. "Rooftop Solar For Your Home" over `media/photos/residential-glass-house-hero.webp` (client-supplied glass-house render), linking to the subsidy section.
  3. "Commercial & Industrial Solar" over `media/photos/commercial-sunset-hero.webp` (client-supplied render).
  - Benefits row: `FEATURES` in the same file (subsidy, lower bills, panel warranty, MNRE).
  - Arrows and dots; swipe on phones; left/right arrow keys. Autoplay pauses on hover or keyboard focus and while the hero is off screen; reduced-motion visitors get an instant switch and no autoplay.
  - Shading is neutral (black), not blue, so the photos keep their natural colours.
  - The previous centred fade slider (with the drone video on slide 3) is saved as `asset-sources/Hero.slider-centred.jsx.txt`; the single-video hero is `src/sections/HeroVideo.jsx`.
- **Drone video (not used by the current hero):** kept for `HeroVideo.jsx` and the earlier slider. Files in `public/media/hero/`:
  - `hero-desktop.mp4`: 1920×1080, a 30-second forward-then-reverse loop, about 7 MB.
  - `hero-phone.mp4`: 540×960, a 9:16 centre crop, about 2.6 MB.
  - `hero-poster*.jpg`: the matching first-frame posters.
- **Video footage:** "Solar Panels On The Rooftop Of A Building" on Pexels ([pexels.com/video/solar-panels-on-the-rooftop-of-a-building-2836004](https://www.pexels.com/video/solar-panels-on-the-rooftop-of-a-building-2836004/)), an aerial of a large commercial rooftop array. Free for commercial use under the Pexels licence. The source is `asset-sources/video/pexels-2836004/`.
- **Previous footage:**
  - The client-supplied AI drone rise (Google Veo, with the Gemini mark): source `asset-sources/video/client-drone.mp4`, encoded files in `asset-sources/video/ai-hero/`. Copy those four files back into `public/media/hero/` to restore it.
  - The Pexels clip by K Enagonio is in `asset-sources/video/old-hero/`.
- **Upgrades:**
  - A clean 1080p export (no visible mark) and a native 9:16 version would sharpen phones.
- **To replace the video:** swap the files, keeping the same names. Encode with ffmpeg, adding a `reverse` + `concat` boomerang if the clip doesn't loop naturally:

```powershell
ffmpeg -i clip.mp4 -vf "scale=1920:-2,hqdn3d=2:2:4:4" -an -c:v libx264 -preset slow -crf 24 -maxrate 3200k -bufsize 6400k -movflags +faststart public/media/hero/hero-desktop.mp4
```

```powershell
ffmpeg -i clip.mp4 -vf "crop=ih*9/16:ih,scale=720:1280,hqdn3d=2:2:4:4" -an -c:v libx264 -preset slow -crf 25 -maxrate 1500k -bufsize 3000k -movflags +faststart public/media/hero/hero-phone.mp4
```

- **Unused alternatives:** the earlier scroll-scrubbed frames (`media/hero/d`, `media/hero/m`, `ScrollFrames.jsx`), the sunset-photo hero and the 3D hero (`three/`) are no longer on the page but kept in the project.
- **Services grid images:**
  - `house-forest.webp` is a client-supplied render, cropped to the house and roof.
  - `panels-closeup.webp` is client-supplied.
  - Confirm licences before launch.

## "A day in your solar home" photos

- **Files:** `public/media/day/`, all client-supplied AI renders of the same house.
- **Wide (tablet/desktop):**
  - `wide-dawn`, `wide-golden` and `wide-night` come from one consistent render set, aligned to each other.
  - `wide-day` is the original midday photo, warped into the same frame using feature matching (OpenCV homography).
  - The energy-flow points were mapped through the same transform, so they sit on the real panels, conduit and inverter.
- **Phones:**
  - `tall-day` is the portrait original.
  - `tall-evening` is the portrait evening render, aligned to it.
  - Dawn, dusk and night are graded from the evening render.
- **Timing:** the scene crossfades between photos on the `TIMELINE` in `src/sections/EnergyDay.jsx`.
- **Controls:** visitors drag the sun (a moon after dark) along the dotted arc in the sky, or use the arrow keys on it, or tap Sunrise / Noon / Sunset / Night (6:30 AM, 12 PM, 6 PM, 8 PM). The arc is placed by `arc` in each scene's settings.
- **Markers:** numbered markers 1–4 on the photo match the four step cards; hovering one lights up the other. Their positions are `marks` in each scene (photo pixels). They are sized from the photo's on-screen scale, so they look the same size on phones, tablets and desktops.
- **Side panel:** one headline number (exporting / charging / from battery / solar share / from grid), a Solar → (Battery) → Home → Grid strip, a one-line 'Today so far', and the battery switch.
- **Battery switch:** shows an illustrative 5 kWh battery with a hybrid inverter (10% reserve, 2.5 kW max). It charges from the midday surplus before anything is exported and runs the evening until about 8:40 PM; a chip by the inverter shows its charge. Settings are `BATT` in the file.
- **Accuracy:** the model is a typical 3 kW on-grid home in AP/Telangana: about 2.25 kW at noon and ~13.5 kWh on a sunny day (~4.5 units per kW). Export and import are shown through the DISCOM's two-way net meter.
- **Device steps:** under the scene, four numbered cards (panels → inverter → home → net meter & grid; the short text is `short` in `howSolarWorks` in `site.js`) light up when that device is working. Cards 1–3 use the solar yellow; card 4 turns green when exporting and blue when importing, matching the lines on the photo. An 'Also included' row lists DC and AC distribution boxes, surge protection, earthing and a lightning arrester (`INCLUDED` in the file). The previous layout (meters, totals grid and a slider in the side panel) is saved as `asset-sources/EnergyDay.before-redesign.jsx.txt`; the very first version that used to be saved there was overwritten and is no longer available.
- **Better portrait sequence:** to improve the phone version, add real `tall-dawn` and `tall-night` renders and point the `tall` frames at them.

## Scroll-scrubbed footage (unused alternative)

- **Clip:** "House with Solar Panels Drone Shot" by K Enagonio on Pexels ([pexels.com/video/house-with-solar-panels-drone-shot-15046856](https://www.pexels.com/video/house-with-solar-panels-drone-shot-15046856/)). Free for commercial use under the Pexels licence; credit is appreciated but not required.
- **How it plays:** the clip is converted to WebP frames with a light warm grade.
  - Desktop: 100 frames at 1440 px (8.3 MB).
  - Phones: 72 frames at 900 px (2.5 MB).
  - A poster JPG paints instantly, then frames stream in and scrolling steps through them, with slight inertia.
  - Reduced-motion and data-saver visitors get the poster only.
- **To swap in the company's own drone footage:** run the commands below with your clip, then update `count` in `ScrollFrames.jsx` if you change the frame numbers. (ffmpeg here is the copy installed with Python's imageio-ffmpeg.)

```powershell
ffmpeg -i clip.mp4 -vf "fps=100/DURATION,scale=1440:-2" -c:v libwebp -quality 40 public/media/hero/d/%03d.webp
```

```powershell
ffmpeg -i clip.mp4 -vf "fps=72/DURATION,scale=900:-2" -c:v libwebp -quality 42 public/media/hero/m/%03d.webp
```

```powershell
ffmpeg -i clip.mp4 -vf "scale=1600:-2" -frames:v 1 public/media/hero/poster.jpg
```

```powershell
ffmpeg -i clip.mp4 -vf "scale=960:-2" -frames:v 1 public/media/hero/poster-m.jpg
```

## How the 3D looks real

- **Sky and lighting:** a real HDRI photo of a golden-hour sky lights the scene. It also fills the reflections in glass, solar panels and the pool. A sharper JPG of the same sky is the visible background.
- **Sun:** the sun's direction is measured from the HDRI, so shadows match the sky. Its height is raised to about 32° so roofs and lawn catch direct light.
- **Surfaces:** photo-scanned textures for plaster, timber cladding, grass and pavers, with colour, bump and roughness detail.
- **Solar panels:** realistic mono-PERC cells (white diamonds between cells), a glass clearcoat that reflects the sky, an aluminium frame and racking, and a moving sunlight glint.
- **Plants:**
  - Photo-scanned shrub models.
  - Trees built from leaf-cluster cards that sway in the wind.
  - Tens of thousands of instanced grass blades.
- **Finishing:**
  - Ambient occlusion (contact shading) on desktops with a dedicated GPU.
  - Bloom, filmic (ACES) tone mapping, a light colour grade and a vignette.

## Asset credits

All CC0 (public domain) from [Poly Haven](https://polyhaven.com). No attribution is required, but it is appreciated.

- **HDRI:** Evening Road 01 (Pure Sky).
- **Textures:** Painted Plaster Wall, Brown Planks 05, Leafy Grass, Concrete Pavers 02.
- **Models:** Shrub 02, Shrub 04.

To rebuild `public/assets` from scratch:

```powershell
python -I scripts/fetch_polyhaven.py asset-sources
```

```powershell
python -I scripts/process_assets.py asset-sources public/assets
```

```powershell
npx gltf-transform optimize asset-sources/models/shrub_02/shrub_02_1k.gltf public/assets/models/shrub_02.glb --compress meshopt --texture-compress webp --texture-size 512 --simplify true --simplify-ratio 0.35
```

Run the last command again with `shrub_04` in place of `shrub_02`.

## Performance

- three.js loads in a separate chunk after first paint; the initial JS has no 3D code.
- The "How it works" model only loads when that section gets close to the screen.
- Rendering pauses when a 3D section is off-screen.
- Device tiers (`src/hooks/useDeviceTier.js`):
  - **Full** (desktop): 1k textures, 2048px shadows, about 45k grass blades. Ambient occlusion only on dedicated GPUs; integrated Intel and mobile GPUs skip it.
  - **Lite** (phones): half-size textures, basic shadows, about 14k grass blades, fewer trees and particles, no ambient occlusion, lower resolution.
  - **Fallback** (no WebGL, reduced motion, data saver, very low-end): static illustration and a 2D diagram.
- Drei `PerformanceMonitor` drops resolution if the frame rate falls.
- Force a tier for testing with `?3d=off`, `?3d=lite` or `?3d=full`.
- Effects switches for testing:
  - `?fx=0` turns post-processing off.
  - `?ao=1` forces ambient occlusion on; `?ao=0` forces it off.
- If a 3D scene crashes, `SceneBoundary` shows the static artwork instead.

## Content to confirm before launch

Content comes only from the current site. Before going live:

1. **Photos.** Add real project photos to `public/images/` and set `image` on each project in `site.js`; the photo then fills the top band of that case-study card. The Residential and Commercial sections take a `src` on `<PanelArt>`. Stand-in panel artwork shows until then.
2. **Testimonials and case studies.** These come from the current site's PM Surya Ghar blog post (Ramesh Kumar, Lakshmi Devi; Benz Circle and Labbipet). Confirm they are real customers, with permission, before publishing.
3. **Numbers that conflict on the current site.**
   - Years in business: 18+ on the home page, 10+ on About.
   - Cities served: 20+ vs 15.
   - These are left out until the company confirms them.
4. **Pricing differs between the current site's pages.**
   - The calculator uses ₹75,000 per kW.
   - The blog uses about ₹60,000 per kW.
   - The calculator here follows the live calculator. Change `calculator.costPerKw` in `site.js` if needed.
5. **Enquiry form.** It currently opens WhatsApp with the details pre-filled, with email as a backup. Connect a form backend or CRM in `src/sections/Contact.jsx` (`send`) if submissions need to be stored.
6. **Legal pages.** Add privacy and terms pages before launch.
7. **Share image.** `og-image.jpg` is referenced in `index.html`; add a 1200×630 image to `public/`.
