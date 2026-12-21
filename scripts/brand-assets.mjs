// Generates favicon, app icons and the default link-preview image.
// Run from the web folder: node scripts/brand-assets.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const APP = "src/app";

const mark = (size, radius = 11) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 40 40">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8657f5"/><stop offset="1" stop-color="#5420a9"/></linearGradient></defs>
  <rect width="40" height="40" rx="${radius}" fill="url(#g)"/>
  <path d="M11 28 18.5 11h3L29 28h-4l-1.6-4h-6.8L15 28h-4Zm6.9-7.3h4.2L20 15.3l-2.1 5.4Z" fill="#fff"/>
  <path d="m26 12 3.5-.5-.5 3.5" stroke="#d6ff4f" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// 1) SVG favicon (sharp in modern browsers)
writeFileSync(`${APP}/icon.svg`, mark(40));

// 2) favicon.ico with 16/32/48 PNG frames (ICO container holding PNGs)
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(mark(s * 4))).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = pngs.map((png, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i] % 256, 0); e.writeUInt8(sizes[i] % 256, 1);
  e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(png.length, 8); e.writeUInt32LE(offset, 12);
  offset += png.length;
  return e;
});
writeFileSync(`${APP}/favicon.ico`, Buffer.concat([header, ...entries, ...pngs]));

// 3) Apple touch icon (square, no transparency)
await sharp(Buffer.from(mark(720, 0))).resize(180, 180).png().toFile(`${APP}/apple-icon.png`);

// 4) Link preview (Open Graph / Twitter) 1200x630
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="0.85" cy="0.1" r="0.7"><stop offset="0" stop-color="#7637eb" stop-opacity="0.85"/><stop offset="1" stop-color="#7637eb" stop-opacity="0"/></radialGradient>
    <radialGradient id="lime" cx="0.05" cy="1" r="0.5"><stop offset="0" stop-color="#d6ff4f" stop-opacity="0.25"/><stop offset="1" stop-color="#d6ff4f" stop-opacity="0"/></radialGradient>
    <linearGradient id="line" x1="0" x2="1"><stop offset="0" stop-color="#a384fb"/><stop offset="1" stop-color="#d6ff4f"/></linearGradient>
    <linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8657f5" stop-opacity="0.5"/><stop offset="1" stop-color="#8657f5" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0e0720"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect width="1200" height="630" fill="url(#lime)"/>
  <g transform="translate(80 72)">
    <svg width="64" height="64" viewBox="0 0 40 40">${mark(40).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>
    <text x="84" y="44" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" fill="#fff">Advolv <tspan fill="#c2b0fe">Media</tspan></text>
  </g>
  <text x="80" y="300" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="92" letter-spacing="-3" fill="#fff">Ads that <tspan font-family="Georgia, serif" font-style="italic" font-weight="400" fill="#d6ff4f">evolve</tspan></text>
  <text x="80" y="398" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="92" letter-spacing="-3" fill="#fff">as you grow.</text>
  <text x="80" y="478" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#ffffff" fill-opacity="0.65">Meta ads · Social media · ChatGPT visibility · Websites</text>
  <path d="M700 590 C760 585 790 560 840 562 S920 520 960 525 S1030 470 1070 462 S1140 420 1200 400 L1200 630 L700 630 Z" fill="url(#area)"/>
  <path d="M700 590 C760 585 790 560 840 562 S920 520 960 525 S1030 470 1070 462 S1140 420 1200 400" fill="none" stroke="url(#line)" stroke-width="6" stroke-linecap="round"/>
</svg>`;
const ogPng = await sharp(Buffer.from(og)).png().toBuffer();
writeFileSync(`${APP}/opengraph-image.png`, ogPng);
writeFileSync(`${APP}/twitter-image.png`, ogPng);
writeFileSync(`${APP}/opengraph-image.alt.txt`, "Advolv Media: Ads that evolve as you grow.");
writeFileSync(`${APP}/twitter-image.alt.txt`, "Advolv Media: Ads that evolve as you grow.");
console.log("Brand assets written to", APP);
