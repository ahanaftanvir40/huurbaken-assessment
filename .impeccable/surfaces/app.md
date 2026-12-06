---
version: 1
slug: "app"
primary_target: "app"
related_targets: []
---

# Home / marketing site (+ How it works, About, FAQ, Contact, Privacy)

## Mode
Persuade

## Audience & job
Owners of rented homes/buildings deciding whether to leave contact details for a direct sale while tenants stay.

## Action
Submit the lead form (name, contact, city, property type) — present in working form in the first viewport.

## Constraints
Bilingual NL/EN; no invented commercial claims; GSAP motion (core, timeline, ScrollTrigger, SplitText, CustomEase, utils, matchMedia); fully responsive; user asked for "bold and confident"; pages: Home, How it works, About, FAQ, Contact, Privacy.

## Direction contract

THESIS: A sale without the street poster. The public listing (TE KOOP / ZU VERKAUFEN / open viewing bills) is pasted on a hoarding and torn away to expose the direct Huurbaken sale underneath; refuses the photo-hero + valuation-card real-estate page.

OWN-WORLD: Paste-grey board #B9B4AA ground, chalk poster paper #ECE8DF sheets, poster black #171615, listing red #C4321F, faded indigo #2F5486, wheat paste #D9B23C; fibrous torn edges (SVG masks + chalk fibre rim), paper grain, halftone photo fragments; Big Shoulders Display (condensed heavy), Gloock (serif layer), Archivo (body), Courier Prime (bill captions). Buttons are torn paper slips.

STORY: Owner sees the listing circus torn away, reads "we buy it rented, tenants stay", sees what a normal sale needs that this one doesn't, the three-step path, the law that protects tenants (koop breekt geen huur / Kauf bricht nicht Miete), and leaves details.

FIRST VIEWPORT: Desktop: left 40% stacked listing posters (red TE KOOP, indigo ZU VERKAUFEN, black OPEN HUIS bill) torn diagonally; right/center a large chalk sheet with ragged edge carrying the condensed offer headline (~110px), one support line, and the working 4-field lead form on the sheet; header strip with logo, nav, NL/EN, CTA slip. Mobile: poster strips stacked above the sheet, form directly under the headline.

FORM: Décollage Torn Hoarding (catalog challenger design-canon-decollage-torn-billboard, bolder re-roll round 1, chosen by user); seed:d9bd39ffde2a3fe1. Signature interaction = load-time rip of the top listing poster (CustomEase accelerate-then-catch) + ScrollTrigger-scrubbed tears that strip "not needed" bills section by section, exposed layers staying exposed.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
