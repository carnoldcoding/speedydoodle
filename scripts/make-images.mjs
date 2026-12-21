// Make the small, modern copies of the artwork that the pages load.
// Run it with `npm run images` after a source picture in src/assets changes.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const source = "src/assets";
const out = "src/assets/web";

// [source file, name of the copy, widths in pixels]
const pictures = [
  ["hero.png", "hero", [560, 929]],
  ["logo.png", "logo", [240, 480]],
  ["parties.png", "live", [520]],
  ["gifts.png", "custom", [520, 1040]],
  ["logos.png", "logos", [520]],
  ["books.png", "books", [520, 1040]],
];

// The children's books panel: Mike's three covers, from his books site, side by side on the
// logo yellow, each with an ink edge and a small tilt like the panels. Covers in
// src/assets/books/, in the order the books site shows them.
const covers = ["1-jumping-jacks-jitterbug-jamboree.jpg", "2-in-the-middle-of-the-night.jpg", "3-13-halloween-lane.jpg"];
const tilts = [-3, 2, -2];
const [canvasWidth, canvasHeight, coverSize, gap] = [1040, 547, 290, 20];
const placed = await Promise.all(
  covers.map(async (file, i) => {
    const cover = await sharp(`${source}/books/${file}`)
      .resize(coverSize, coverSize, { fit: "cover" })
      .extend({ top: 4, bottom: 4, left: 4, right: 4, background: "#010101" })
      .rotate(tilts[i], { background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer({ resolveWithObject: true });
    const left = Math.round((canvasWidth - (3 * coverSize + 2 * gap)) / 2 + i * (coverSize + gap) - (cover.info.width - coverSize) / 2);
    const top = Math.round((canvasHeight - cover.info.height) / 2);
    return { input: cover.data, left, top };
  }),
);
await sharp({ create: { width: canvasWidth, height: canvasHeight, channels: 3, background: "#fcec04" } }).composite(placed).png().toFile(`${source}/books.png`);

await mkdir(out, { recursive: true });
for (const [file, name, widths] of pictures) {
  for (const width of widths) {
    const info = await sharp(`${source}/${file}`).resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`${out}/${name}-${width}.webp`);
    console.log(`${name}-${width}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
  }
}

// The three share cards. The PNG files come from docs/design-studies/share-card.html,
// opened at 1200 by 630 pixels in a browser and saved as a screenshot.
await mkdir("public/share", { recursive: true });
for (const card of ["home", "gallery", "services"]) {
  const info = await sharp(`docs/design-studies/img/card-${card}.png`).jpeg({ quality: 86, mozjpeg: true }).toFile(`public/share/${card}.jpg`);
  console.log(`share/${card}.jpg  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}
