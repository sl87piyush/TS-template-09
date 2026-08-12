---
name: Petit Paris
description: A postcard-led dessert city where Parisian polish meets warm, playful patisserie.
colors:
  paris-sky: "#93d4fd"
  powder-blue: "#a8c8e8"
  midnight-navy: "#1e2a4a"
  soft-navy: "#344568"
  pastry-cream: "#f5f0e8"
  sugar-white: "#fefcf8"
  confectioner-blush: "#e8a0b0"
  editorial-blue: "#4a8cc8"
  ink-blue: "#2f6d9f"
  navy-line: "rgba(30, 42, 74, 0.2)"
typography:
  display:
    fontFamily: "Didot, 'Bodoni 72', 'Bodoni MT', Georgia, serif"
    fontSize: "clamp(3rem, 6vw, 5.7rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  display-hero:
    fontFamily: "Didot, 'Bodoni 72', 'Bodoni MT', Georgia, serif"
    fontSize: "clamp(4rem, 7.2vw, 7.4rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  body:
    fontFamily: "'Avenir Next', Avenir, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Avenir Next', Avenir, 'Segoe UI', sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.13em"
  handwritten:
    fontFamily: "'Snell Roundhand', 'Segoe Script', cursive"
    fontSize: "1.45rem"
    fontWeight: 400
rounded:
  square: "0"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "14px"
  md: "20px"
  lg: "28px"
  xl: "60px"
components:
  button-primary:
    backgroundColor: "{colors.midnight-navy}"
    textColor: "{colors.sugar-white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0 22px"
    height: "52px"
  button-outline:
    backgroundColor: "{colors.sugar-white}"
    textColor: "{colors.midnight-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0 22px"
    height: "52px"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.midnight-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0 17px"
    height: "44px"
  field:
    backgroundColor: "{colors.sugar-white}"
    textColor: "{colors.midnight-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "0 17px"
    height: "58px"
  print-caption:
    backgroundColor: "{colors.pastry-cream}"
    textColor: "{colors.midnight-navy}"
    rounded: "{rounded.square}"
    padding: "28px 30px 30px"
---

# Design System: Petit Paris

## Overview

**Creative North Star: "Postcards from a Dessert City"**

Petit Paris is an illustrated dessert city seen through polished postcards: a framed patisserie-stationery hero, bright Paris-by-day chapters, ink-blue editorial type, confectionery portraits, stamps, handwritten notes, and an after-dark closing scene. The experience is premium but never solemn. It uses grand scale and careful whitespace for refinement, then interrupts that calm with character art, moving marquees, tilted paper ephemera, blue-and-cream awning stripes, and small blush surprises.

The system feels authored rather than decorated. Product photography establishes appetite appeal; illustration gives the brand inhabitants and mythology; typography directs the visitor toward menu, ordering, gifting, and locations. Desktop uses cinematic side-by-side chapters, while mobile restages the same material as stacked posters, swipeable product rails, and a dedicated portrait footer composition.

**Key Characteristics:**

- Full-width powder, sky, cream, and navy chapters with decisive changes of scene.
- High-contrast Didot/Bodoni display type paired with restrained Avenir interface copy.
- Postal ephemera: stamps, tickets, caption cards, clipped notes, rules, and offset ink shadows.
- A recurring illustrated pastry cast, balanced by appetizing editorial photography.
- Square, print-like controls with clear labels; circles are reserved for icons, stamps, and stickers.
- One orchestrated motion gesture per scene, with a complete reduced-motion fallback.

## Colors

The palette moves between bright Paris-by-day blues and an ink-dark after-hours navy, with cream as the printable paper surface and blush used like a confectioner's mark.

### Primary

- **Midnight Navy:** The principal ink, body text, primary action, marquee, newsletter, and evening-footer field.
- **Paris Sky:** The most vivid daylight field, used for the opening scene, dessert-city rail, and ordering chapter.

### Secondary

- **Powder Blue:** The softer location and page-hero field; it supports long sections without competing with type.
- **Editorial Blue:** The italic display accent that makes key words feel annotated or underlined by the brand.

### Tertiary

- **Confectioner Blush:** A deliberately scarce accent for stamps, hearts, stickers, selection, and physical-looking offset edges.
- **Ink Blue:** The handwritten-note color, separating personal asides from formal display text.

### Neutral

- **Pastry Cream:** The tactile paper neutral for statements, postcards, labels, and quiet breathing sections.
- **Sugar White:** The cleanest surface for the page ground, forms, drawers, and light actions.
- **Soft Navy:** Secondary body copy where full navy would feel too sharp.
- **Navy Line:** Hairlines, field strokes, dividers, and card rules that preserve structure without introducing gray.

**The Day-and-Night Rule.** Daylight chapters use sky, powder, cream, and sugar white; saturated navy owns moments of concentrated drama such as the ticker, newsletter, pattern break, and final night scene.

**The Blush Stamp Rule.** Blush behaves like a baker's seal, not a general background: keep it confined to small circular stamps, hearts, stickers, and print offsets.

## Typography

**Display Font:** Didot, with Bodoni and Georgia fallbacks  
**Body Font:** Avenir Next, with Avenir and Segoe UI fallbacks  
**Handwritten Font:** Snell Roundhand, with Segoe Script and cursive fallbacks

**Character:** The pairing treats a patisserie like a fashion editorial that still knows how to give directions. Didot supplies tall, dramatic rhythm; Avenir keeps navigation, forms, and factual copy immediate; the handwritten face adds brief human notes rather than long passages.

### Hierarchy

- **Hero Display** (400, responsive 4rem–7.4rem, 0.98 line-height): the first-viewport promise and large page openings; italicized words switch to Editorial Blue or Sugar White.
- **Section Display** (400, responsive 3rem–5.7rem, 0.98 line-height): major chapter titles, location names, and editorial statements.
- **Card Title** (400, approximately 2rem–2.4rem, 0.98 line-height): product families, journal headlines, and drawer titles.
- **Body** (400, 1rem, 1.6 line-height): explanatory copy; feature passages rise slightly to 1.08–1.16rem and use a generous 1.8 line-height.
- **Label** (700, approximately 0.68–0.74rem, 0.1–0.18em tracking, uppercase): navigation, kickers, buttons, badges, form labels, and postal metadata.
- **Handwritten Note** (400, approximately 1.2–1.55rem): short personal asides, rotated a few degrees as if placed by hand.

**The Editorial Scale Rule.** A section title must be visibly larger than its supporting copy; do not reduce the display face to ordinary interface scale or use it for paragraphs.

**The Three-Voice Rule.** Didot speaks the story, Avenir handles action and information, and Snell Roundhand whispers an aside. Each role remains distinct.

## Layout

The primary shell is fluid with a maximum width of 1320px and 32px desktop side margins. The hero and navigation use a wider 1480px stage. Major sections follow a generous vertical rhythm of roughly 90–190px, with more space above a heading than below it; quieter copy blocks stay narrow even when the color field is full width.

Desktop compositions prefer asymmetric two-column grids: photography or illustration occupies the larger field while copy, navigation, or a form occupies the smaller one. Product favourites use a 12-column, two-up editorial grid with alternating vertical offsets. The dessert-city chapter combines one large illustrated scene with a typographic category index; location cards share a strict divided field.

At 1180px, the full navigation yields to a menu button. At 820px, two-column sections stack, the header logo is centered between menu and bag actions, and product grids become horizontal scroll-snap rails. At 560px, actions become full-width, image crops are art-directed, and dense footer/navigation layouts simplify. The footer uses a dedicated portrait source below 700px rather than shrinking the desktop panorama.

**The Chapter Rule.** Each major scroll passage gets one dominant composition and one dominant color field. Avoid repeating a generic centered section or card grid all the way down the page.

**The Mobile Poster Rule.** Mobile is a restaging: stack the visual story, preserve poster-scale titles, switch to intentional crops, and use horizontal rails where a desktop grid would become too small.

## Elevation & Depth

The default system is flat and print-like. Depth comes from tonal chapter changes, image cropping, borders, and sparse hard offset shadows that resemble layered paper. A softer ambient shadow appears only where a surface genuinely floats above the scene, such as an order form, drawer, toast, or location tag.

### Shadow Vocabulary

- **Paper Offset** (`5px 5px 0 rgba(30,42,74,.15)`): primary buttons; tightens to `2px 2px 0 rgba(30,42,74,.18)` on hover.
- **Postcard Offset** (`8px 8px 0 #1e2a4a` or `10px 10px 0 #e8a0b0`): caption cards, tickets, and the footer postcard.
- **Ambient Float** (`0 20px 60px rgba(30,42,74,.14)`): forms and compact overlays that sit above a patterned or photographic field.
- **Header Lift** (`0 10px 40px rgba(30,42,74,.08)`): the fixed header only after scroll or on interior routes.

**The Printed-First Rule.** Surfaces stay flat at rest. Use hard offset shadows for paper ephemera and soft shadows only for true overlays; never give every card a generic floating shadow.

## Shapes

The base geometry is rectangular and editorial: square buttons, square fields, full-bleed image frames, hairline rules, and unrounded cards. Physical ephemera can rotate two to five degrees, use offset color plates, or take on a clipped paper silhouette. Circular geometry is emphatic and scarce: 44px icon buttons, directional discs, eggless seals, and social stickers.

**The Postal Geometry Rule.** Rectangles carry information; circles certify, point, or delight. Do not soften ordinary containers with medium-radius application-card corners.

## Components

### Buttons

- **Shape:** Square and poster-like (0 radius), with a minimum 44px touch target and a canonical 52px primary height.
- **Primary:** Midnight Navy with Sugar White uppercase Avenir labels, generous tracking, horizontal padding, and a small paper-offset shadow.
- **Hover / Focus:** Rise 2px, tighten the offset shadow, and send the arrow 4px forward. Keyboard focus is a visible 3px Midnight Navy outline with 4px separation.
- **Outline / Quiet / Text:** Outline actions use Sugar White with a navy stroke; quiet and text actions remove the box and retain a decisive navy underline.

### Chips

- **Style:** Square 44px filter controls with a navy hairline, uppercase label type, and compact horizontal padding.
- **State:** Unselected chips are transparent; selected chips invert to Midnight Navy with Sugar White text.

### Cards / Containers

- **Corner Style:** Square, except for stamps and icon discs.
- **Background:** Image-led product cards sit directly on the page; cream or white cards are reserved for annotations, forms, and factual inserts.
- **Shadow Strategy:** Product and location cards remain flat. Printed caption cards may use a hard offset; true overlays may use Ambient Float.
- **Border:** Hairline Navy Line dividers structure card copy and lists.
- **Internal Padding:** Compact captions start near 20–30px; forms and larger paper surfaces use approximately 24–36px.

### Inputs / Fields

- **Style:** Square 58px fields with a one-pixel Midnight Navy stroke, Sugar White or transparent fill, and clear left-side icon/label alignment.
- **Focus:** A global 3px navy focus outline remains visible; native input outlines are removed only where the enclosing field provides the stroke.
- **Feedback:** Toasts use Midnight Navy with Sugar White text and a check icon; preview-only or unavailable actions state their status in adjacent copy.

### Navigation

The fixed desktop navigation centers the supplied transparent brown wordmark between two link groups. Labels are small uppercase Avenir with an animated one-pixel underline for hover and active state. The header begins transparent over the home hero, then becomes near-white with a subtle lift after scroll; interior routes begin in the solid state. Mobile preserves a genuinely centered wordmark, pins menu and bag actions to opposite edges, and opens a full-height Powder Blue panel with large Didot links.

### Patisserie Stationery Hero

The home hero is a cream stationery field framed by powder-blue stripes, ornate dessert portraits, ribbons, and a scalloped lace edge. Desktop centers live typography in the intentionally quiet field. Phones use a dedicated portrait composition with the same framed illustrations plus a restrained cake, croissant, and macaron vignette forming the lower stage. Decorative art stays out of the copy-safe center rather than competing with the message.

### Striped Statement Poster

“Everyday deserves dessert” sits on a slightly rotated cream paper panel over the supplied hand-painted blue-and-cream stripe texture. A one-pixel navy edge and hard navy offset create printed depth; the central PP watermark remains pale enough to preserve headline and body-copy contrast.

### Favourite Card

The canonical product card is mostly photography: a large art-directed crop, a small cream status badge when needed, and a circular arrow that rotates into place on hover. On the home page, the full favourites chapter sits over a repeated supplied pastry-sketch paper pattern; the heading and card captions use near-opaque cream paper fields to preserve contrast. Mobile converts the set into an 84vw scroll-snap rail rather than compressing the images.

### Dessert-City Chapter

This signature component pairs a full-height character illustration with a cream, hard-shadowed postcard caption and a blush passport stamp containing the supplied blue Paris symbol. A Midnight Navy ticker above it carries italic Didot character names. The adjacent category index uses oversized display links, strict numbering, and one-pixel dividers.

### Footer Night Scene

The footer is a full-bleed illustrated Paris-after-dark close with a cream logo ticket, grouped navigation, twinkling marks, and a tilted final postcard CTA. Desktop and mobile use separate scene artwork so characters and copy remain intentionally composed in both orientations.

## Do's and Don'ts

### Do:

- **Do** alternate full-width daylight and night chapters so the page reads like a sequence of postcards.
- **Do** pair appetite-led product photography with authored Parisian character illustration; each has a different job.
- **Do** keep display headlines large, short, and rhythmically broken; keep supporting paragraphs narrow and calm.
- **Do** reserve circles and blush for stamps, stickers, directional controls, and small moments of affection.
- **Do** preserve 44px touch targets, visible focus, semantic labels, focus traps, and reduced-motion behavior.
- **Do** art-direct mobile imagery and composition instead of scaling the desktop layout down.

### Don't:

- **Don't** round ordinary buttons, cards, forms, or section containers; this world is printed and postal, not app-dashboard soft.
- **Don't** use blush as a broad section background or scatter it across every control; its rarity creates the confectionery accent.
- **Don't** place ambient shadows under every card; flat fields, hairlines, and paper offsets are the native depth language.
- **Don't** use the handwritten face for paragraphs, navigation, or important instructions.
- **Don't** replace the pastry cast or product photography with generic icon tiles, abstract gradients, or stock component chrome.
- **Don't** hide core content behind entrance animation; motion begins from a legible, visible state and collapses under reduced-motion preferences.
