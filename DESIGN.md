---
name: Raniel Roque portfolio
description: Charcoal, one crimson, square corners, and a grid of small squares that builds the real apps.
colors:
  page-dark: "#15171b"
  panel-dark: "#202329"
  ink-dark: "#e7e9ee"
  mute-dark: "#a9adb6"
  line-dark: "#363a43"
  accent-dark: "#ff6b85"
  cell-dark: "#202328"
  page-light: "#eef0f5"
  panel-light: "#fcfcfe"
  ink-light: "#181a1f"
  mute-light: "#525661"
  line-light: "#ccd0da"
  accent-light: "#b41c3e"
  cell-light: "#e1e4ec"
  crimson: "#d4284d"
typography:
  heading:
    fontFamily: Archivo
    fontWeight: 800
    fontStretch: 118%
    letterSpacing: -0.03em
  body:
    fontFamily: Archivo
    fontWeight: 400
    fontStretch: 100%
    fontSize: 1.125rem
    lineHeight: 1.625
rounded:
  control: 10px
  bar: 14px
  other: 0
---

# Design

The look was chosen by the owner from the style of miguelo.io. It borrows the language (charcoal, crimson, pixel grid), not that site's logo, layouts or wording.

## Colour

Tokens live in `src/app/globals.css`. Dark is the default; light is a switch.

- **Crimson** fills areas under white text: the main button, the chosen option, the contact band. It is the same in both themes.
- **Accent** is the same hue tuned for text, underlines and focus rings on the page.
- Nothing else is coloured. The screenshots bring their own colours.

## Type

One family, Archivo, stored in `src/app/fonts/`. Headings use its wide, heavy end; body text uses the normal width. Use the classes in `globals.css`, not one-off sizes:

- `.type-hero` the opening line and Contact me
- `.type-page` project titles
- `.type-section` section headings
- `.type-item` headings inside a section
- `.type-label` small headings, such as a degree
- `.type-name` the name in the header

## Lettering

- Sentence case for headings, buttons, menus and captions: "Work experience", not "Work Experience". Never all capitals.
- Names keep their own capitals: products, companies, degrees, awards, certificates.
- Commas before the last item in a list: "Laravel, React, and Next.js".
- Months are three letters: "Feb 2026". Ranges use an en dash: "Nov 2025 – Feb 2026".
- Curly apostrophes: I’m, not I'm.

## Shape

Buttons have soft corners: `rounded-control` (10px), and `rounded-bar` (14px) for a bar that holds buttons. Everything else, such as pictures, text boxes, and the grid, keeps square corners. Thin lines separate; only glass has a shadow.

## Glass

Text boxes are frosted glass (`GlassCard.tsx`, `.glass`). Crimson squares sit behind two corners, sharp outside the box and blurred through it. Do not put glass on a flat background, because nothing shows through. The header and phone menu are glass too, but less see-through, so labels stay readable over white screenshots.

## The grid

- `PixelStage.tsx` draws the opening. Squares are 24px apart (16px on phones) and start from the corner of the app screen, so both line up.
- To change apps, the squares turn crimson and rebuild the next screenshot from left to right in 1.7 seconds.
- Squares behind text marked `data-quiet` stay plain, so the words are easy to read.
- `PixelEdge.tsx` leads into the crimson contact band. 
- `lib/usePixelSwap.ts` uses the same squares to change one picture into the next, in Certificates and in the picture viewer. Use the grid only for these: the start, the end, changing a picture, and the corners behind glass.

## Motion

Main headings on the home page, and the title of each project page, type themselves the first time they are seen (`Typed.tsx`), then never again until the page reloads. Use it for those only, not for small headings or body text.

The grid is the one big movement. Everything else is a short fade or a colour change, except the viewer: a picture grows out of its place on the page and returns there. The changing apps can be paused, stop when a visitor picks one, and wait while the pointer or keyboard focus is on them. With reduced motion, the grid is still and apps switch at once.

## Icons

- `PixelIcon.tsx`: 9 by 9 pictures before the main home page headings, passed as `icon` to `Typed`. One idea each, with a little accent colour. Not for project titles or small headings.
- `Icon.tsx`: thin line icons beside labels in buttons and links. Arrows follow the direction of travel: down the page, right to a project, left to go back, up and right to another site.
- An icon never replaces a label, except in `.square-button`.

## Picture viewer

`Viewer.tsx` shows every picture in one frame: 16:9 from 640px up, full width and height on phones. Pictures are never cropped. The page shows behind them through a dark see-through layer (`.viewer-veil`), in both themes. Never blur that layer: it covers the whole screen, so moving pictures would lag. Zoom is always 2x (2.5x on phones). Do not size the viewer to the picture.

## Controls

- `.button-main` (crimson), `.button-quiet` (outline), `.button-solid` (charcoal, on the contact band), `.button-glass` (frosted, always with `PixelBits` behind it).
- `.choice` for picking one of several. `.square-button` for icons. `.menu-link` for the main menu.
- Every control is at least 44px high.
- The theme button is a pixel sun or moon (`ThemeIcon.tsx`) with no box. It shows the theme you would switch to.
