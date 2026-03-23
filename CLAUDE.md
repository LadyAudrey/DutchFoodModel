# Dutch Food Model — Portland Adaptation

> **Shared practices live in the root `CLAUDE.md` one level up (`../CLAUDE.md`).**
> Claude Code loads it automatically from parent directories. That file covers
> the spirit of this work, working-together practices, who Audrey is, and session
> endings. This file covers only what's specific to this project.

## What this project is

Adapting Dutch precision greenhouse and vertical farming methods for Portland,
Oregon — with a community-ownership model, not a venture-capital one.

This is the second project built on the MyNest pattern. The Astro site lives at
the project root (src/, pages, layouts, components). Research, brainstorms, and
planning live alongside it in Content/ and Life/.

## Why this matters

The Dutch model proved that national commitment to "twice as much food, half
the resources" actually works — 10x yield per acre, 97% fewer chemicals, 90%
less water. Grōv Technologies showed vertical farming can push even further:
1,500x yield on the same footprint.

But the technology only worked because the Netherlands committed as a culture.
The relational infrastructure came first. That's why MyNest comes before this
project in the sequence — the mind calms before the physical abundance develops.

## Portland advantages

- Willamette Valley agricultural base
- Urban density and food culture
- Progressive policy environment
- Mild climate (lower heating costs for greenhouses)
- Cheap hydroelectric power for LED systems

## Open questions

- Entry point: farms, urban land trusts, community gardens?
- Crop focus: leafy greens and herbs for restaurant/direct-to-consumer?
- Governance: cooperative or land trust model?
- Audrey's local contacts — not yet captured

## Project structure

```
DutchFoodModel/                # Project root + Astro site
├── CLAUDE.md                  # This file
├── astro.config.mjs           # Astro configuration
├── tailwind.config.mjs        # Tailwind theme (sage/terracotta/stream/loam)
├── src/
│   ├── pages/                 # Site pages
│   ├── layouts/               # BaseLayout
│   ├── components/            # Header, Footer, ThemeToggle
│   └── styles/                # global.css with semantic tokens
├── Content/
│   ├── Research/              # Articles, data, references
│   └── Braindumps/            # Raw thinking
└── Life/                      # Planning, timelines, contacts
```

## Image credits — TODO

Three Pexels images were added (March 2026) and need photographer attribution:
- `hydroelectric-dam.jpg` — Pexels photo ID **2929255** (hydro article)
- `oil-refinery.jpg` — Pexels photo ID **15970032** (energy landscape article)
- `battery-storage.jpg` — Pexels photo ID **433308** (sodium-ion batteries article)

Five pre-existing images in `public/images/` also need source verification:
- `portland-rose.jpg` — likely Audrey's photo
- `portland-skyline.jpg` — likely Audrey's or Pexels (unknown)
- `canopy-growth.jpg` — likely Audrey's photo
- `dry-farmland.jpg` — likely Pexels (unknown ID)
- `greenhouse-interior.jpg` — likely Pexels (unknown ID)
- `hands-soil-seeds.jpg` — likely Pexels (unknown ID)

One image copied from the Forest repo:
- `city-reservoir-night.jpg` — Audrey's photo (polder model article)

Once sources are confirmed, add visible credit lines to the site (under hero
images or in a credits page). Pexels license doesn't require attribution but
this project values it.

## Current status

Proof of concept phase. Site built (Astro + Tailwind). Research compiled.
Friend offered land for 2-bucket Bato setup. NedSpace town hall March 24.
