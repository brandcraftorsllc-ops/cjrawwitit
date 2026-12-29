# Interaction notes

Captured from https://cjsdemo.base44.app/ on 2026-12-30.

## Pages

`/`, `/lookbook`, `/fit-guide`, `/about`, `/help`, `/checkout`, `/order-confirmed`, and a 404 page.
Shop and Drops in the navigation are not pages. They scroll to `#shop` and `#drops` on the homepage.
`/?cat=tees|hoodies|sets|hats` filters the homepage product grid and scrolls to it.

## Behaviour

| Element | Behaviour |
| --- | --- |
| Marquee | 34s linear loop, hidden on checkout and order-confirmed |
| Header | Sticky, 64px tall on phones and 72px from 640px, blurred background |
| Navigation | Inline from 1024px, left drawer below that |
| Mobile shop bar | Fixed to the bottom below 1024px, hidden on checkout pages |
| Section jumps | Smooth scroll, stops 104px below the top. From another page it goes home first (after a fixed 140ms on the reference, once the page is ready in this build) |
| Tape labels | On 50% visibility, once: scale 1.25 to 1 and fade in, spring stiffness 340, damping 17 |
| Hero words | Rise 0.5em and fade in, delays 80/190/300ms, spring stiffness 200, damping 24 |
| Product card | Hover swaps to the worn photo (300ms), zooms 1.04 (500ms), shows "Quick view" |
| Card Add button | Shows "Added ✓" for 700ms, then opens the bag. Size M is preselected |
| Quick view | Size must be picked ("Pick a size first."), quantity 1 to 9, opens the bag after 850ms |
| Hotspots | Toggle a product card with Add and View |
| Bag | Right drawer, free-shipping bar to $100, saved in localStorage as `rawwitit-cart-v1` |
| Dialogs | 200ms fade and zoom. Drawers slide 500ms in, 300ms out. Overlay fades 150ms |
| Search | Matches product name or category |
| Checkout | $6 standard, free from $100, $18 express. Demo only: nothing is charged or sent |
| Drop alerts | Email required, phone optional. Saved to the Base44 `DropSignup` table |

## Limits of the capture

- Base44's own "Edit with Base44" badge, demo banner and analytics are platform extras, not site content.
- A successful signup was not submitted, to avoid writing to the live database. Its texts come from the site's code.
- Opening `/checkout` directly with an empty bag stays on "Loading your bag…" on the reference. That is a bug there:
  its code contains a "Your bag is empty" screen that never appears.
- Product names, photos, measurements and brand story are marked as placeholders by the reference itself.
