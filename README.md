# Discover Charlotte

A traveler's guide to Charlotte, North Carolina — built as a portfolio piece.

Static HTML/CSS/JS. No build step. Drop it on any static host (GitHub Pages, Netlify, Cloudflare Pages, S3).

## Structure

```
charlotte-site/
├── index.html              # Home
├── things-to-do.html       # Full attractions grid (filterable)
├── carowinds.html          # Deep-dive: Carowinds & Fury 325
├── whitewater-center.html  # Deep-dive: U.S. National Whitewater Center
├── neighborhoods.html      # Uptown, NoDa, South End, Plaza Midwood, …
├── parks-outdoors.html     # Freedom Park, Whitewater Center, Latta, …
├── getting-here.html       # CLT airport, Lynx Blue Line, driving
├── plan-your-visit.html    # Itineraries — day, weekend, with kids
├── sports.html             # Panthers, Hornets, Charlotte FC, Knights, Checkers
├── index.preview.html      # Self-contained preview (all CSS/JS inlined)
├── assets/
│   ├── css/site.css
│   └── js/site.js
└── images/                 # Drop real photos here (see below)
```

## Design

- Palette: **Hornets teal (#00788C) + purple (#1D1160)** on a warm off-white paper.
- Type: Fraunces (display serif) + Inter (sans) + JetBrains Mono.
- Layout: 1320px max-width column, hard 30px gutter floor, full-bleed colored bands.

## Replacing the SVG plate illustrations with real photos

Every plate placeholder is built so a real photo automatically takes over when one is provided. To use a real image:

```html
<div class="plate plate--coast plate--4x5" data-mark="CLT · UPTOWN">
  <img src="images/charlotte-skyline.jpg" alt="Charlotte uptown skyline at dusk">
</div>
```

The `.plate:has(> img)` CSS rule hides the SVG illustration, the title, the sub-label, and the data-mark badge — and `object-fit: cover` fills the frame.

## Deploying to GitHub Pages

After pushing to GitHub:

1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: **`main`**, folder: **`/ (root)`**
4. Save. The site goes live at `https://<your-username>.github.io/<repo-name>/`.

## Credits

Hornets Teal/Purple hex values via [TeamColorCodes](https://teamcolorcodes.com/charlotte-hornets-color-codes/).
