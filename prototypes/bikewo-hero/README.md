# BikeWo hero: client showcase prototype

A five-chapter scroll hero built from flat-illustration stills (no video). It shows
the interaction we would ship, using the same mechanics as the final build.

## Run

```powershell
node prototypes/bikewo-hero/serve.mjs 4173
```

Open http://localhost:4173 (add `?nointro` to skip the intro curtain).
`storyboard.html` is a contact sheet of the five scenes.

## Regenerate the scenes

```powershell
node prototypes/bikewo-hero/tools/build-scenes.mjs
```

Scenes are hand-authored SVG (1920x1080) written to `assets/scenes/`. Palette and
shared shapes live in `tools/kit.mjs`.

## Chapters (from bikewo.in)

1. EV Logistics
2. Strategic Asset Leasing
3. Energy Infrastructure
4. Niche Electrification Projects
5. Mobility Technology

## How it behaves

- One wheel tick / swipe / arrow key = one chapter (GSAP `ScrollTrigger.observe`).
- Page scroll is locked while the hero is active; it unlocks after chapter 5 and
  re-locks when you scroll back to the top.
- `moveCamera()` in `hero.js` pans the scene track. In the full build this is
  replaced by seeking and looping a pre-rendered video per chapter.

## Known limits

- Wordmark is a text placeholder, not the real BikeWo logo.
- Fonts (Poppins, Inter) load from Google Fonts, so first view needs internet.
- Desktop-first. On phones the two text cards cover most of the scene.
- Hotspot cards close with the x button, not Escape.
