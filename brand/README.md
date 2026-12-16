# Teevexa brand assets

The mark: a tapering logarithmic (nautilus-style) spiral with three notches
cut through it, converging on a single amber core. Two colors only —
teal `#07727E` and amber `#D78C09` — no gradients, no bevels.

## icon/
The mark on its own, transparent background, for placing over anything.
- `teevexa-icon-teal.svg` / `teevexa-icon-teal-{512,1024,2048}.png` — for light or white surfaces.
- `teevexa-icon-white.svg` / `teevexa-icon-white-{512,1024,2048}.png` — for dark or colored surfaces.
- The amber core dot is fixed in both — never recolor it.

## profile-picture/
`teevexa-profile-512.png`, `teevexa-profile-1024.png` — solid teal square,
white mark, amber core. Use this one for LinkedIn, X, Instagram, Facebook,
YouTube, GitHub, WhatsApp Business — any avatar. The mark is deliberately
scaled down and centered so nothing gets cut off when the platform crops it
into a circle.

## lockup/
Icon + "TEEVEXA" wordmark side by side, set in Sora Bold (the site's own
display face) at the gap ratio you approved (~26% of the icon's width).
- `teevexa-lockup-light-bg.png` — teal on transparent, for light surfaces.
- `teevexa-lockup-dark-bg-transparent.png` — white on transparent, for dark surfaces.
- `teevexa-lockup-dark-bg-solid.png` — white mark on a solid teal fill, for when you need one self-contained file (email signatures, a slide, a PDF cover).

## favicon-app-icons/
Copies of what's live on teevexa.com right now — `favicon.svg`, `favicon.ico`,
`favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`.
Kept here for reference; the live source of truth is `public/` in the repo.

## Quick rules
- Never place the teal-on-transparent icon on a dark background, or the
  white-on-transparent icon on a light one — use the matching variant instead.
- Never change the amber core to any other color.
- Don't stretch anything non-uniformly — scale width and height together.
- Minimum size: don't run the icon below ~24px, or the lockup below ~120px
  wide — the ribbon's taper gets lost below that.
