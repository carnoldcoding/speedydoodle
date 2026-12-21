# Spec: Children's books panel on the home page

Status: accepted 2026-12-20

## Intent

Mike, 2026-12-20: "Could you make another section so when you scroll down you see the sections,
Caricatures, Custom, and Logos, etc. Could you make one that's just for the Children's Books??
Right now there's just that small link of text at the very bottom that says children's books??"

## Facts (read 2026-12-20)

- `src/routes/home.tsx`: the "What we offer" band shows the `work(prices)` list as three panels
  (`live`, `custom`, `lni`) in `grid gap-14 md:grid-cols-3 md:gap-10`. Each panel is a
  `PicturePanel` that links to a gallery, an `h3` title, one line, and a "Get a quote"
  `ComicButton`. The list's type ties each entry to a `QuoteType`.
- The footer links "Children's books" to `SITE.books`, `https://speedydoodlestudios.com/`
  (`src/lib/site.ts`).
- The books site lists three books, each with an Amazon link: *Jumping Jitterbug Jamboree*
  (`dp/1734556161`), a second book (`dp/1734556110`), and *13 Halloween Lane* (`dp/B0F9LMSLQ4`).
  Its covers are `assets/book1-cover.jpg`, `assets/book2-cover.jpg`, and an Amazon image
  (`m.media-amazon.com/images/I/91F-zf8S+VL._SL1500_.jpg`).
- `npm run check` fails if the home page shows an amount of money.

## Scope

In:
- A fourth panel, "Children's books", in the "What we offer" band.
- The band's layout for four panels.
- One picture made from the three covers.

Out:
- A books gallery page or gallery category.
- Editing the panel from the admin panel.
- The books in the search-engine data (JSON-LD).
- Changes to the footer.

## Requirements

- R1. The "What we offer" band shows four panels, in this order: Live events, Custom
  caricatures, Logos and illustrations, Children's books.
- R2. From 768 pixels wide, the panels show as two rows of two. Below 768 pixels they stay one
  column, as now.
- R3. The Children's books panel's picture is the three book covers side by side, in the order
  the books site shows them, as a WebP file in `src/assets/web/` at 520 and 1040 pixels wide, with
  `srcSet`, width and height like the other panels. The alt text names the three books.
- R4. The picture and the title link to `SITE.books`, in the same tab. The picture's label for
  screen readers says it opens the children's books site.
- R5. The panel has no "Get a quote" button, and no price.
- R6. The panel's line is: "Mike writes and draws rhyming picture books for the bedtime shelf."
- R7. The other three panels look and work as before.
- R8. `npm test`, `npm run check` and `npm run build` pass, and a test confirms the home page
  links to `SITE.books` from the band and has four panels.

## Decisions

- A fourth panel, not a separate section: Mike names the three panels as the model.
- Two by two on desktop: four panels across would make each picture too narrow at the band's
  width.
- The covers come from Mike's own books site, so no new art is needed from him.
- Same tab, as the footer link does.
- No button: a book is bought on Amazon from the books site, not quoted.
- The panel is fixed in code, like the other three; the admin panel does not edit them.
- Release: a pull request into `dev` with a Netlify preview for the user to show Mike, then
  release v2.4.0 through `releases/2.4.0` into `main`.

## Open questions

None.

## Acceptance checks

- R1, R2, R5, R6, R7: the user and Mike look at the Netlify preview on a phone and a desktop.
- R3: `ls src/assets/web/books-*.webp` lists both sizes; the alt text in `home.tsx` names the
  three books.
- R4: in the preview, the picture and the title open speedydoodlestudios.com in the same tab.
- R8: the three commands exit 0; the new test is in the output.
