// Responsive images for Eagle View (development tool, never deployed).
//
// Setup once:   npm install            (installs "sharp", an image library)
// Then run:     node tools/images.js
//
// How to add a photo:
//   1. Put the full-size master in _source-assets/masters/<property>/<name>.webp (or .jpg/.png)
//   2. In the page, write a plain tag:
//        <img src="assets/img/<property>/<name>.webp" sizes="(max-width: 759px) 100vw, 50vw" alt="..." loading="lazy">
//      (sizes = how wide the image appears on screen; leave out loading="lazy" for the hero image)
//   3. Run this tool. It creates AVIF + WebP copies at several widths in assets/img/<property>/
//      and turns the tag into a responsive <picture>. Tags already converted are left alone.
//
// Special cases:
//   - <img id="..."> (images swapped by JavaScript) stay a plain <img> using the 1200 px WebP.
//   - <img data-defer> (later slideshow slides) get data-src / data-srcset; main.js loads them after the page.
//   - Gallery links (href) and swap lists (data-img) that point at a master get a generated size.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const PAGES = ["index.html", "lodge/index.html", "farm/index.html", "golf/index.html", "kimi/index.html"];
const MASTERS = "_source-assets/masters";
const WIDTHS = [480, 800, 1200, 1800, 2400];
const QUALITY = { webp: 74, avif: 45 }; // AVIF 45 matched WebP 74 in measured quality (PSNR) with about 33% fewer bytes
// A master reference looks like assets/img/lodge/jona-17.webp; generated copies end in -<width> (jona-17-800.webp)
const REF = /((?:\.\.\/)?)assets\/img\/(lodge|farm|golf|kimi)\/([a-z0-9_-]+)\.webp/;
const isMaster = name => !/-\d{3,4}$/.test(name);

const made = {}; // "<property>/<name>" -> { widths, ratio }

async function variants(prop, name) {
  const key = `${prop}/${name}`;
  if (made[key]) return made[key];
  const file = fs.readdirSync(path.join(MASTERS, prop)).find(f => f.replace(/\.\w+$/, "") === name);
  if (!file) throw new Error(`No master for ${key} in ${MASTERS}/${prop}/`);
  const src = path.join(MASTERS, prop, file);
  const { width, height } = await sharp(src).metadata();
  const widths = WIDTHS.filter(w => w < width);
  if (!widths.length || width - widths[widths.length - 1] > 200) widths.push(Math.min(width, 2400));
  for (const w of widths) {
    for (const fmt of ["avif", "webp"]) {
      const out = `assets/img/${prop}/${name}-${w}.${fmt}`;
      if (fs.existsSync(out)) continue;
      const img = sharp(src).resize({ width: w });
      await (fmt === "avif" ? img.avif({ quality: QUALITY.avif, effort: 4 }) : img.webp({ quality: QUALITY.webp, effort: 6 })).toFile(out);
    }
  }
  console.log(`  ${key}: ${widths.join(", ")} px`);
  return (made[key] = { widths, ratio: height / width });
}

const list = (dir, prop, name, v, fmt) => v.widths.map(w => `${dir}assets/img/${prop}/${name}-${w}.${fmt} ${w}w`).join(", ");
const pick = (v, target) => v.widths.filter(w => w <= target).pop() || v.widths[0];

async function convert(tag) {
  const m = tag.match(new RegExp(`src="${REF.source}"`));
  if (!m || !isMaster(m[3])) return tag;
  const [ref, dir, prop, name] = m;
  const v = await variants(prop, name);
  const sizes = (tag.match(/ sizes="([^"]*)"/) || [, "100vw"])[1];
  let img = tag.replace(/ (sizes|width|height|decoding)="[^"]*"/g, "");
  if (/ id="/.test(tag)) { // swapped by JavaScript: plain img at 1200 px
    const w = pick(v, 1200);
    return img.replace(ref, `src="${dir}assets/img/${prop}/${name}-${w}.webp"`).replace("<img", `<img width="${w}" height="${Math.round(w * v.ratio)}"`);
  }
  const def = pick(v, 800);
  const lazy = / loading="lazy"/.test(tag), sz = lazy ? `auto, ${sizes}` : sizes;
  const defer = / data-defer/.test(tag), s = defer ? "data-srcset" : "srcset";
  img = img.replace(ref, `${defer ? "data-src" : "src"}="${dir}assets/img/${prop}/${name}-${def}.webp" ${s}="${list(dir, prop, name, v, "webp")}" sizes="${sz}"`)
           .replace("<img", `<img width="${def}" height="${Math.round(def * v.ratio)}" decoding="async"`);
  return `<picture><source type="image/avif" ${s}="${list(dir, prop, name, v, "avif")}" sizes="${sz}">${img}</picture>`;
}

(async () => {
  for (const page of PAGES) {
    let html = fs.readFileSync(page, "utf8");
    console.log(page);
    // 1. plain <img> tags that still point at a master
    for (const tag of html.match(/<img [^>]*>/g) || []) {
      const converted = await convert(tag);
      if (converted !== tag) html = html.replace(tag, converted);
    }
    // 2. gallery links and swap lists that still point at a master
    for (const [attr, target] of [["href", 1800], ["data-img", 1200]]) {
      for (const [all, dir, prop, name] of [...html.matchAll(new RegExp(`${attr}="${REF.source}"`, "g"))]) {
        if (!isMaster(name)) continue;
        const v = await variants(prop, name);
        html = html.replace(all, `${attr}="${dir}assets/img/${prop}/${name}-${pick(v, target)}.webp"`);
      }
    }
    fs.writeFileSync(page, html);
  }
  console.log("Done. Images are responsive (AVIF + WebP).");
})();
