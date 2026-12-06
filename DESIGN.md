---
name: Huurbaken
description: A sale without the street poster. Listing bills torn off a paste board to expose the direct sale underneath.
colors:
  board-base: "#cdc8be"
  board: "#b9b4aa"
  board-deep: "#a59f93"
  chalk: "#ece8df"
  chalk-2: "#e1dccf"
  fibre: "#f5f2eb"
  ink: "#171615"
  ink-soft: "#3b3834"
  red: "#c4321f"
  red-deep: "#9f2617"
  indigo: "#2f5486"
  indigo-deep: "#213d63"
  wheat: "#d9b23c"
typography:
  display:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(2.35rem, 1.3rem + 3.3vw, 4.25rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 1.5rem + 3.9vw, 5.25rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 1.45rem + 2vw, 3.25rem)"
    fontWeight: 900
    lineHeight: 0.9
  title-sm:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(1.45rem, 1.2rem + 0.8vw, 1.9rem)"
    fontWeight: 900
    lineHeight: 0.95
  serif:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(3rem, 1.6rem + 5vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.04em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1rem, 3.2vw, 3rem)"
  section: "clamp(5rem, 9vw, 9rem)"
  shell: "86rem"
  tear: "18px"
  tear-slip: "9px"
components:
  slip-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.9rem 0.6rem"
    height: "3.25rem"
  slip-ink-hover:
    backgroundColor: "{colors.red}"
  slip-red:
    backgroundColor: "{colors.red}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.9rem 0.6rem"
    height: "3.25rem"
  slip-red-hover:
    backgroundColor: "{colors.ink}"
  slip-chalk:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.9rem 0.6rem"
    height: "3.25rem"
  slip-chalk-hover:
    backgroundColor: "{colors.wheat}"
  slip-sm:
    padding: "0.55rem 1.35rem 0.45rem"
    height: "2.6rem"
  field-input:
    backgroundColor: "{colors.chalk-2}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.85rem"
    height: "3rem"
  field-label:
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
  choice-chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.75rem"
    height: "2.9rem"
  choice-chip-checked:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.chalk}"
  sheet-chalk:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  sheet-red:
    backgroundColor: "{colors.red}"
    textColor: "{colors.chalk}"
  sheet-indigo:
    backgroundColor: "{colors.indigo}"
    textColor: "{colors.chalk}"
  sheet-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.chalk}"
  sheet-wheat:
    backgroundColor: "{colors.wheat}"
    textColor: "{colors.ink}"
---

# Design System: Huurbaken

## Overview

**Creative North Star: "The Torn Hoarding"**

The site is a street hoarding: a grey paste board layered with printed bills. The public listing (a red TE KOOP poster) is pasted over the building and gets ripped off, leaving a "Verhuurd" bill and a scrap of the old listing beside the Huurbaken offer. Every surface is a piece of paper. It is inked in one of five poster colours, grained, torn on at least one edge, rimmed with exposed white fibre, and pasted slightly off-square. Nothing floats on the page as a card; each sheet is stuck to the wall.

Density is poster density. Display type is huge, condensed and set tight. Sheets overlap their neighbours and turn by a degree or two. Reading copy sits on calm chalk sheets with a generous measure, so the loud layer and the reading layer never compete. The motion follows the same idea: on load the TE KOOP listing rips off the building photo in two pieces, and as you scroll each "not needed" listing bill tears in half and drops away. Torn layers stay torn.

The direction rejects the photo-hero plus valuation-card real-estate page. Photographs are colour prints on poster paper: pasted on a torn sheet, lightly muted, with a faint dot screen and grain pressed into them. They are never clean full-bleed imagery.

**Key Characteristics:**
- Paste-grey board ground with paper grain multiplied over it.
- Every content surface is a torn, grained poster sheet in one of five inks: chalk, red, indigo, ink, wheat.
- Torn edges are SVG masks in three profiles, rimmed with a fibre-white drop-shadow and a soft lift.
- Condensed heavy uppercase display (Big Shoulders 900), a Gloock serif voice, Archivo body, Courier Prime bill captions.
- Photographs print in colour on poster paper, mounted on torn chalk or wheat sheets, never full-bleed.
- Small rotations (roughly -3deg to +5deg) and overlaps stand in for a rigid grid.
- Buttons are torn paper slips. No radius anywhere.

## Colors

Five flat poster inks on a grey paste board. Colour comes from whole sheets of ink, not from accents sprinkled onto white.

### Primary
- **Listing Red** (red): the colour of the TE KOOP listing, its hero cover and the leftover "Te ko" scrap. The second line of the hero headline. Primary action slips, the closing poster, struck-through "not needed" rules, the "Not needed" serif label, active nav underline, field focus and error edge, link underlines.
- **Dried Red** (red-deep): error message text on chalk, where plain red would not hold contrast.

### Secondary
- **Faded Indigo** (indigo): the full-width law poster (koop breekt geen huur), process step three and the How it works subpage poster. Takes chalk text and wheat highlights.
- **Indigo Deep** (indigo-deep): defined for indigo shading. Not currently used on any surface.

### Tertiary
- **Wheat Paste** (wheat): the third ink. Used for small poster sheets (the hero "Verhuurd" bill, the doorbell-panel print on the law poster, the condition note, process step two, the FAQ subpage poster), display highlights on ink and indigo, footer column labels, text selection, and the focus halo.

### Neutral
- **Board Base** (board-base): the body background colour under the paste-board texture. It is never seen bare: board.svg (alpha .13) and grain.svg multiply over it, so it renders as Paste Board.
- **Paste Board** (board): the rendered ground grey, what the eye sees once the textures land on Board Base. Browser theme colour and scrollbar track. Use it when a flat colour has to match the page ground.
- **Board Deep** (board-deep): the "board" tone for a sheet that reads as an older pasted layer.
- **Chalk Paper** (chalk): the main reading sheet and the usual photo mount. Hero offer sheet, hero photo poster, header strip, bill reasons, FAQ, buy list.
- **Chalk Pressed** (chalk-2): the base for form fields, mixed 70% with white so fields read as pressed paper.
- **Fibre White** (fibre): only the exposed paper fibre rim along torn edges. It is never used as a fill.
- **Poster Black** (ink): text, the footer and mobile menu sheets, the "Verkocht?" bill behind the closing poster, the default slip, the checked property-type chip, field underlines and FAQ rules.
- **Ink Soft** (ink-soft): body copy, leads and field labels on chalk. Also the disabled slip.

### Named Rules
**The Whole Sheet Rule.** A colour arrives as a whole sheet of ink: a poster, a slip, a band. Red, indigo and wheat never show up as tinted backgrounds, gradients or thin decorative accents on chalk. The exceptions are functional red: strike-through lines, link underlines, focus and error edges.

**The Fibre Is Not Paper Rule.** Fibre white only exists where paper has been torn. If it shows up as a background, the material has stopped making sense.

**The Printed Photo Rule.** A photograph is a colour print on the paper it is pasted with. It is lightly muted (saturate .92, contrast 1.06, sepia .06), and a faint dot screen (3.5px) plus grain is multiplied over it at 55%, so it sits in the paper rather than on it. The hero building print is the one exception: full saturation with a slight brightness lift (contrast 1.06, brightness 1.04), still under the same screen.

## Typography

**Display Font:** Big Shoulders (with Arial Narrow, sans-serif), weights 700/800/900
**Serif Font:** Gloock (with Georgia, serif), 400
**Body Font:** Archivo (with system-ui, sans-serif), 400 to 700
**Label/Mono Font:** Courier Prime (with Courier New, monospace), 400/700

**Character:** Big Shoulders is the wood-type voice of the poster: condensed, black, uppercase and stacked tight. Gloock is the second printed layer, an editorial serif for the law, the "Not needed" stamp and the asides. Archivo carries the reading. Courier Prime is the small typed print at the foot of a bill.

### Hierarchy
- **Display** (900, clamp 2.35rem to 4.25rem, line-height 0.88, uppercase): the hero headline only, a plain promise with its second line in Listing Red. Decorative posters go far larger (up to 12rem) with line-height 0.8.
- **Headline** (900, clamp 2.6rem to 5.25rem, 0.86, uppercase): section titles and the subpage hero title, held to roughly 11 to 14ch.
- **Title** (900, clamp 2rem to 3.25rem, 0.9, uppercase): bill names, the FAQ teaser title, the form success message.
- **Title Small** (900, clamp 1.45rem to 1.9rem, 0.95, uppercase): step titles, buy rows, footer tagline, the law translation line.
- **Serif** (400, clamp 3rem to 6rem for the law title, 1.35rem to 1.9rem for asides, line-height 1, -0.01em): the law statement, the "Not needed" label, form notes, the wheat condition note.
- **Lead** (400, clamp 1.0625rem to 1.25rem, 1.55, max 38rem): the single support sentence under every headline.
- **Body** (400, 1.0625rem, 1.6, prose up to 66ch, FAQ answers 62ch): reading copy.
- **Label** (Courier Prime, 0.8125rem, 0.04em; uppercase at 700 and 0.06em on field labels): bill captions, field labels, photo captions, legal references.

### Named Rules
**The Two Voices Rule.** A heading is either condensed black uppercase (Big Shoulders) or the Gloock serif, and never a mix of the two inside one heading. The serif is kept for statements of law and short human asides.

**The Typed Print Rule.** Courier Prime only appears in the small print layer: captions on bills and photos, field labels, legal references. It never sets a heading.

## Layout

The page sits in a centred shell (max 86rem, side gutter clamp 1rem to 3rem) with a 12-column grid at 1024px and up. Section rhythm is one vertical step (clamp 5rem to 9rem). Hero and closing bands use fractions of it (0.6x, 0.8x, 0.9x).

Composition is asymmetric. A title column of 4 to 5 columns sits sticky beside a 7-column stack of sheets. In the hero, the chalk offer sheet takes columns 1 to 7 and the building print takes columns 8 to 12, with the Verhuurd bill and the red scrap pasted over its corners. Inside a stack the sheets get alternating offsets (margin-left 0 to 6rem) and small rotations, so the wall looks hand-pasted, not gridded. Process steps overlap by -1.5rem with staggered tops and rising z-index.

Below 1024px the hoarding collapses. The building print sits above the offer sheet as a wide crop (12:5 on phones, 4:3 from 640px, 4:5 on desktop) and the sheet tucks under it. On phones the form follows the headline directly and the support sentence moves below the form. Rotations and offsets drop to their `lg:` variants only, so mobile sheets sit square apart from the poster strips. Breakpoints follow Tailwind defaults (640, 768, 1024, 1280).

## Elevation & Depth

Depth is physical paper on a wall, not UI elevation. Each torn sheet carries a wrapper filter that stacks three drop-shadows following the torn mask: a hard fibre-white line above and below the tear (2px to 3.5px, depending on the tear profile), then a soft lift. Layering comes from overlap, rotation and paste order. Sheets lying flat in the page (the header strip, bills over bills) use the fibre rim without the lift. When one sheet is cut into masked pieces, the rim sits on the wrapper that holds the pieces, never on each piece, so the cut line does not draw a fibre edge of its own.

### Shadow Vocabulary
- **Lift** (`drop-shadow(0 14px 18px rgb(23 22 21 / 0.2))`): the single ambient shadow. It always sits under a fibre rim, on a pasted sheet.
- **Fibre rim, vertical** (`drop-shadow(0 var(--fibre-w) 0 #f5f2eb) drop-shadow(0 calc(var(--fibre-w) * -1) 0 #f5f2eb)`): exposed paper along top and bottom tears.
- **Fibre rim, horizontal** (`drop-shadow(±2.5px 0 0 #f5f2eb)`): along left and right tears.

### Named Rules
**The Mask-Follows-Shadow Rule.** Shadows are `filter: drop-shadow` on a wrapper so they follow the torn silhouette. `box-shadow` on a torn sheet would draw a rectangle under ragged paper, so it is never used there.

## Shapes

Zero radius everywhere: paper is cut or torn, never rounded. (The favicon's rounded square is a platform affordance, not part of the system.) The defining silhouette is the torn edge: an SVG mask strip repeated along a side, with a solid body behind it. There are three tear profiles. Profile 1 is 18px deep over a 1200px repeat. Profile 2 is 24px over 1400px with a 3.5px fibre. Profile 3 is 14px over 900px with a 2px fibre. Sheets pick a profile with a hash of their classes, so neighbours never tear alike. Sheets tear on the top, the bottom, both, or the sides. Slips tear left and right at 9px. Animated rips use full-sheet masks (two rip halves, two split halves) that leave jagged diagonal edges.

Rules are 2px solid ink (FAQ, buy rows, field underlines). An uncommitted choice is drawn with a 2px dashed border.

## Components

### Buttons (Slips)
Torn paper slips: a strip of grained ink torn on both short ends.
- **Shape:** no radius, left and right edges torn (9px), min height 3.25rem (small: 2.6rem).
- **Primary (slip-red):** Listing Red with chalk Big Shoulders 800 at 1.25rem, uppercase, 0.04em, trailing arrow. Used for the main CTA in the header, the form and the mobile menu.
- **Default (slip-ink):** Poster Black with chalk text. It hovers to red.
- **On red (slip-chalk):** Chalk with ink text. It hovers to wheat. Used on the red closing poster.
- **Hover:** the ink swaps (red goes to ink, ink to red, chalk to wheat), the slip lifts 2px and turns -0.6deg, and the arrow moves 4px right (0.35s, ease-out `cubic-bezier(0.16, 1, 0.3, 1)`). Active resets the transform.
- **Focus:** the slip turns red and its wrapper draws a wheat halo that follows the torn mask.
- **Disabled:** Ink Soft, progress cursor, no motion.

### Chips (Property type)
- **Style:** a Big Shoulders 800 uppercase label at 1.15rem in a 2px dashed ink box (55% ink), min height 2.9rem.
- **State:** the checked choice draws solid and fills Poster Black with chalk text. Hover makes the dashes full ink. Focus is a 3px wheat outline.

### Cards / Containers (Sheets)
- **Corner Style:** none. Edges are torn.
- **Background:** one of the five inks (or board-deep for an old layer), with the grain texture multiplied in.
- **Shadow Strategy:** fibre rim plus lift (see Elevation & Depth).
- **Border:** none.
- **Internal Padding:** 1.5rem to 3.5rem across, 2.5rem to 3.5rem down. A sheet always clears its tear depth.

### Inputs / Fields
- **Compact form (hero):** three fields only: name, one "phone or email" field validated as either, and town, in a two-column grid with town spanning both. The full form (contact page) adds separate email and phone, property type, units and notes.
- **Style:** pressed chalk (chalk-2 mixed 70% with white), no box border, a 2px ink underline, no radius, min height 3rem. Labels are Courier Prime 700 uppercase at 0.8125rem in Ink Soft.
- **Focus:** the field lightens to near white, the underline turns red and thickens with an inset, and keyboard focus adds a 2px ink outline.
- **Error:** red underline, a 9% red wash over chalk, and a Dried Red message at 600 weight. The form-level error is a red strip with chalk text.

### Navigation
- **Header:** a sticky chalk strip, torn along the bottom with a flat fibre rim. Logo on the left, Big Shoulders 800 uppercase links at 1.3rem (hover red, current page underlined red at 3px, offset 0.35em), the NL/EN switcher, and a small red slip.
- **Mobile:** an ink square toggle with a two-bar icon opens a full-height ink sheet torn at the top. It holds display-size links (2.6rem) separated by chalk/20 rules, with the current page in wheat and a red slip at the end.
- **Footer:** an ink sheet torn along the top, overlapping the last section by one tear depth. Wheat Courier column labels, chalk links that hover to wheat.

### Listing Poster (Signature)
A decorative poster that is never content: aria-hidden, pointer-events off, an oversize display word in red, indigo, ink or wheat. In the hero: the red "Te ko" remnant scrap torn on its right edge and the wheat "Verhuurd" bill. Behind the closing poster: an ink "Verkocht?" bill. On subpages one poster (Verhuurd, Stap 1–5, AVG, Vragen?) sits behind a chalk sheet turned -0.6deg. Lettering on poster colour carries the press-worn speckle mask, and the sheet is turned 1.5 to 7 degrees.

### Hero Rip (Signature)
Motion only. A red TE KOOP listing (with a Courier caption at its foot) covers only the building print, never the offer sheet, which is readable from the first frame. On load it is ripped off in two masked pieces (rotations about -18deg and +12deg, the accelerate-then-catch rip ease, about 1.1s). The paper stays opaque until it has left the frame. The building print settles from a 1.03 scale, the scrap swings in, and the Verhuurd bill slaps on with a back-out ease as the rip clears. A 4s CSS fallback hides the cover if the script never runs.

### Tear-Away Bill (Signature)
Motion only. A coloured listing bill is pasted over a chalk reason sheet, split into two masked halves, and ripped apart (rotations of about -19deg and +11deg, with a custom accelerate-then-catch ease, about 1.05s), revealing the struck-through bill name and the serif "Not needed". The flat fibre rim sits on the bill wrapper rather than on either half, and the second half overlaps the first by 0.8%, so an intact bill reads as one sheet with no seam. The section heading column stacks above the bills (z-20), so falling halves pass under it. It only exists when JavaScript runs and reduced motion is off. Without it, the content underneath shows as is.

### Poster Print
A colour photograph mounted inside a torn chalk or wheat sheet with a narrow paper margin, treated per the Printed Photo Rule. It appears as the hero building print, the discarded for-sale sign beside the "Not needed" heading, the room photo on the law poster with a wheat doorbell-panel print pasted over its corner (slapped on last), the square row thumbnails in "What we buy", and the facade on About. Each figure or group carries a Courier caption or credit, and every photo is credited on the About page.

## Do's and Don'ts

### Do:
- **Do** build every content surface as a torn sheet: one ink, grain multiplied, a torn edge, a fibre rim, and lift when it sits on the board.
- **Do** rotate pasted sheets by small amounts (-3deg to +5deg) and overlap them. Mobile sheets that hold content stay square.
- **Do** set headings in Big Shoulders 900 uppercase at line-height 0.86 to 0.95, and keep the Gloock serif for law and short asides.
- **Do** make every primary action a red torn slip with a trailing arrow.
- **Do** vary tear profiles between neighbouring sheets (three profiles exist).
- **Do** gate decorative motion layers behind the `motion` class so content is fully visible without JavaScript or with reduced motion.
- **Do** keep reading copy on chalk in Ink Soft, at 38rem for leads and up to 66ch for prose.

### Don't:
- **Don't** round corners. Radius is 0 throughout.
- **Don't** use `box-shadow` for elevation on torn sheets. Use wrapper drop-shadows that follow the mask.
- **Don't** run a photograph full-bleed or unmounted. Every photo is a colour print on a torn sheet, under the faint dot screen and grain.
- **Don't** introduce colours outside the five inks and the board greys, and don't use gradients or tinted washes of red, indigo or wheat (error states excepted).
- **Don't** set headings in Courier Prime or Archivo.
- **Don't** let a listing poster carry real content. Posters are aria-hidden decoration.
