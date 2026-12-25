# Spec: More to scroll to on the phone home page

Status: accepted 2026-12-25

Repo: `speedydoodle` (the frontend). No change to `speedydoodle-backend`.
Terms: see `CONTEXT.md`.
Related spec: `docs/specs/phone-first-screen.md` ("the first screen spec"). This spec replaces
its R14 (the hero sentence is below the artwork), its D5 (the sentence stays in the phone
layout), and the sentence part of its R8 and R16.

## Intent

The user, 2026-12-25: on mobile, remove the exposition underneath the hero on the home page.
"It prevents the intersection observer from starting the animations for the linked sections, so
people don't know it exists. They need to see that there's more to scroll to before scrolling."

Measured on the live site on 2026-12-25, at 393 by 659 pixels: 117 pixels of "What we offer"
are on the first screen, and all of its parts are invisible, because the section waits for 400
pixels (20% of its height of 1998). Without the sentence, 213 pixels are on the first screen,
which is still not enough. So the start rule changes too.

## Scope

In:

- The phone layout of the hero, and the space between the hero and the first picture.
- The start rule of the `Reveal` component, at each width.
- The entrance of the "What we offer" panels, at each width.
- `docs/motion.md`, and a note in the first screen spec.

Out:

- The look of the wide layout.
- The gallery wall, which has a start rule of its own.
- The keyframes, the durations, and the easings.
- An arrow or a text that tells the visitor to scroll.

## Requirements

### The first screen, phone layout

- R1. The hero shows the artwork and the band, and no sentence.
- R2. The hero sentence stays in the HTML and stays visible in the wide layout.
- R3. With no scroll, the "What we offer" heading and 20 pixels or more of its first picture
  are on the screen at 375 by 548, 360 by 640, 393 by 659, and 430 by 740 pixels.

### The start of an entrance

- R4. A scroll section starts when 80 pixels of it, or 20% of its height if that is less, are
  on the screen. The rule applies at each width. The one exception is in R5.
- R5. At each width, the "What we offer" heading and each of its four panels start on
  their own. The heading follows R4. A panel starts when 20 pixels of it are on the screen. A
  panel below the screen does not start.
- R6. Removed on 2026-12-25 by the user's decision. It said that the heading and the four
  panels start together in the wide layout.
- R7. A section that is on the screen at page load starts when the hero entrance ends, 1180 ms
  after it began. If the visitor scrolls before then, the section starts at once.
- R8. With "reduce motion" on, or with JavaScript off, each part shows finished.

### Files that record the design

- R9. `docs/motion.md` states the rules in R4, R5, and R7, and its table for the phone hero
  has no row for the sentence.
- R10. The first screen spec has a line that names this spec at each replaced point.

## Decisions

- D1 (the sentence). Hidden in the phone layout, not deleted. The wide layout uses it, and
  `npm run check` requires it in the HTML. Rejected: moving it lower on the phone page.
- D2 (the start rule). A distance in pixels. A percentage of a tall section is a long scroll:
  20% of "What we offer" is 400 pixels. Rejected: a special rule for this one section, because
  the next tall section would have the same fault.
- D3 (panels start on their own). With the new rule, the whole section would start at page
  load, and the lower three panels would play unseen. A panel starts at 20 pixels, not 80,
  because the smallest screens show only 20 to 50 pixels of the first picture with no scroll.
  On 2026-12-25 the user extended this to the wide layout: at 1280 by 800 pixels, about 100
  pixels of the section show at page load, so all four panels played below the screen.
- D4 (the space). Three spaces get smaller in the phone layout: below the band, above the
  heading, and between the heading and the first picture. The sizes are chosen to meet R3.
- D5 (the wait). The movement starts after the hero ends, so it draws the eye down. A scroll
  cancels the wait, because motion never delays an action (`docs/motion.md`).
- D6 (no scroll hint). The heading and the cut-off picture show that there is more.

## Open questions

None.

## Acceptance checks

By a program, on the built site:

- `npm run typecheck`, `npm run test`, and `npm run check` report no failure. (R2)
- Headless Chrome, with no screenshot, reads positions at the four sizes in R3. A pass is: the
  sentence is not displayed, the bottom of the heading is on the screen, and the first picture
  has 20 pixels or more on the screen. (R1, R3)
- In the same run, with no scroll, the heading and the first panel have started 2 seconds after
  load, and the fourth panel has not. After a scroll to the fourth panel, it has. (R4, R5)
- In the same run, "What we offer" has not started 500 ms after the hero began. In a second
  load with a scroll at that time, it starts at once. (R7)
- At 1280 by 800 pixels, the sentence is displayed, and with no scroll no panel has started. After
  a scroll to the last row, all four panels have. (R2, R5)
- With "reduce motion" emulated, and in a second load with JavaScript off, the opacity of each
  part is 1. (R8)
- A read of `docs/motion.md` and the first screen spec shows the changes. (R9, R10)

By a person, on an iPhone in Safari, on the Netlify preview of the release pull request:

- At the top of the home page, with no scroll: the artwork, the band, the "What we offer"
  heading, and the top of the first picture are visible. The heading arrives after the hero.
- During a slow scroll, each panel draws itself as it enters the screen.
