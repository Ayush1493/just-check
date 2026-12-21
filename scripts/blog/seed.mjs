// Generates a branded cover for each article, uploads it to the Supabase "media"
// bucket and publishes the posts (insert or update by slug).
//
// Run from the web folder:  node scripts/blog/seed.mjs
// Preview covers only:      node scripts/blog/seed.mjs --covers-only
import sharp from "sharp";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { posts } from "./posts.mjs";

const coversOnly = process.argv.includes("--covers-only");

const themes = {
  violet: { bg: "#7637eb", fg: "#ffffff", sub: "#ffffffaa", accent: "#d6ff4f", card: "#ffffff", ink: "#150c2a", glow: "#d6ff4f" },
  ink: { bg: "#150c2a", fg: "#ffffff", sub: "#ffffff99", accent: "#d6ff4f", card: "#ffffff", ink: "#150c2a", glow: "#7637eb" },
  lavender: { bg: "#ece6fa", fg: "#150c2a", sub: "#150c2a99", accent: "#7637eb", card: "#ffffff", ink: "#150c2a", glow: "#a384fb" },
  zest: { bg: "#d6ff4f", fg: "#150c2a", sub: "#150c2aaa", accent: "#7637eb", card: "#ffffff", ink: "#150c2a", glow: "#ffffff" },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Wrap a title into lines of roughly `max` characters. */
function wrap(text, max) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max && line) {
      lines.push(line);
      line = w;
    } else line = (line + " " + w).trim();
  }
  if (line) lines.push(line);
  return lines;
}

// Decorative illustrations, drawn in a 600x600 box on the right of the cover.
const motifs = {
  budget: (t) => `
    <circle cx="300" cy="300" r="230" fill="${t.ink}" opacity="0.18"/>
    <g transform="translate(110 150)">
      ${[90, 140, 120, 200, 180, 260, 300].map((h, i) => `<rect x="${i * 56}" y="${320 - h}" width="40" height="${h}" rx="12" fill="${i > 4 ? t.accent : t.card}" opacity="${0.55 + i * 0.07}"/>`).join("")}
    </g>
    <circle cx="430" cy="170" r="78" fill="${t.accent}"/>
    <text x="430" y="200" text-anchor="middle" font-family="Segoe UI, Arial" font-size="92" font-weight="700" fill="${t.ink}">₹</text>`,
  form: (t) => `
    <rect x="150" y="70" width="270" height="470" rx="44" fill="${t.card}"/>
    <rect x="175" y="120" width="220" height="16" rx="8" fill="${t.ink}" opacity="0.85"/>
    <rect x="175" y="150" width="150" height="12" rx="6" fill="${t.ink}" opacity="0.25"/>
    ${[200, 262, 324].map((y) => `<rect x="175" y="${y}" width="220" height="44" rx="12" fill="${t.ink}" opacity="0.07" stroke="${t.ink}" stroke-opacity="0.15"/>`).join("")}
    <rect x="175" y="400" width="220" height="52" rx="26" fill="#7637eb"/>
    <text x="285" y="433" text-anchor="middle" font-family="Segoe UI, Arial" font-size="22" font-weight="700" fill="#fff">Submit</text>
    <circle cx="455" cy="170" r="62" fill="${t.accent}"/>
    <path d="M425 170 l22 22 l40 -44" stroke="${t.ink}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  building: (t) => `
    <rect x="110" y="190" width="150" height="330" rx="14" fill="${t.ink}"/>
    <rect x="280" y="100" width="190" height="420" rx="14" fill="#7637eb"/>
    ${[0, 1, 2, 3, 4, 5].map((r) => [0, 1].map((c) => `<rect x="${135 + c * 60}" y="${220 + r * 48}" width="38" height="28" rx="5" fill="${t.accent}" opacity="${(r + c) % 3 ? 0.9 : 0.35}"/>`).join("")).join("")}
    ${[0, 1, 2, 3, 4, 5, 6].map((r) => [0, 1, 2].map((c) => `<rect x="${305 + c * 52}" y="${130 + r * 52}" width="34" height="30" rx="5" fill="#fff" opacity="${(r * c + r) % 4 ? 0.85 : 0.3}"/>`).join("")).join("")}
    <rect x="80" y="515" width="440" height="14" rx="7" fill="${t.ink}" opacity="0.4"/>
    <circle cx="470" cy="120" r="46" fill="${t.accent}"/>
    <path d="M470 98 a22 22 0 0 1 22 22 c0 18 -22 38 -22 38 s-22 -20 -22 -38 a22 22 0 0 1 22 -22z" fill="${t.ink}"/>`,
  reel: (t) => `
    <rect x="170" y="60" width="260" height="480" rx="42" fill="${t.ink}"/>
    <rect x="186" y="76" width="228" height="448" rx="30" fill="url(#mg)"/>
    <circle cx="300" cy="300" r="56" fill="#ffffff" opacity="0.9"/>
    <path d="M285 272 l44 28 l-44 28z" fill="${t.ink}"/>
    <rect x="206" y="470" width="150" height="12" rx="6" fill="#fff" opacity="0.9"/>
    <rect x="206" y="492" width="100" height="10" rx="5" fill="#fff" opacity="0.6"/>
    <g transform="translate(440 170)"><circle r="44" fill="#fff"/><path d="M0 16 l-20 -20 a12 12 0 0 1 20 -14 a12 12 0 0 1 20 14z" fill="#e1306c"/></g>
    <g transform="translate(110 380)"><rect x="-60" y="-28" width="120" height="56" rx="28" fill="${t.accent === "#7637eb" ? "#7637eb" : "#fff"}"/><text y="9" text-anchor="middle" font-family="Segoe UI, Arial" font-size="24" font-weight="700" fill="#fff">Reels</text></g>`,
  chat: (t) => `
    <rect x="200" y="90" width="320" height="110" rx="30" fill="#7637eb"/>
    <rect x="230" y="125" width="230" height="14" rx="7" fill="#fff" opacity="0.9"/>
    <rect x="230" y="152" width="160" height="14" rx="7" fill="#fff" opacity="0.6"/>
    <rect x="80" y="240" width="380" height="250" rx="30" fill="${t.card}"/>
    <circle cx="125" cy="285" r="20" fill="${t.accent}"/>
    <rect x="160" y="277" width="140" height="14" rx="7" fill="${t.ink}" opacity="0.7"/>
    <rect x="110" y="325" width="320" height="44" rx="12" fill="${t.accent}"/>
    <rect x="130" y="340" width="190" height="14" rx="7" fill="${t.ink}"/>
    <rect x="110" y="385" width="260" height="14" rx="7" fill="${t.ink}" opacity="0.2"/>
    <rect x="110" y="415" width="210" height="14" rx="7" fill="${t.ink}" opacity="0.2"/>
    <path d="M495 380 l12 -30 l12 30 l30 12 l-30 12 l-12 30 l-12 -30 l-30 -12z" fill="${t.accent}"/>`,
  tracking: (t) => `
    <path d="M90 130 h420 l-130 170 v150 l-160 60 v-210z" fill="${t.card}" opacity="0.95"/>
    <path d="M90 130 h420 l-40 52 h-340z" fill="${t.accent}"/>
    ${[[160, 70], [300, 50], [440, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="${t.accent}"/><line x1="${x}" y1="${y + 16}" x2="${x}" y2="128" stroke="${t.accent}" stroke-width="4" stroke-dasharray="6 6"/>`).join("")}
    <circle cx="300" cy="545" r="40" fill="${t.ink}"/>
    <path d="M282 545 l12 12 l24 -26" stroke="${t.accent}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  education: (t) => `
    <circle cx="300" cy="310" r="220" fill="#7637eb" opacity="0.15"/>
    <path d="M300 150 l230 90 l-230 90 l-230 -90z" fill="${t.ink}"/>
    <path d="M170 290 v110 c0 40 260 40 260 0 v-110 l-130 50z" fill="#7637eb"/>
    <line x1="500" y1="250" x2="500" y2="390" stroke="${t.ink}" stroke-width="8"/>
    <circle cx="500" cy="400" r="18" fill="#d6ff4f"/>
    <rect x="140" y="470" width="120" height="70" rx="10" fill="#fff"/><rect x="156" y="488" width="88" height="10" rx="5" fill="${t.ink}" opacity="0.3"/><rect x="156" y="508" width="60" height="10" rx="5" fill="${t.ink}" opacity="0.3"/>
    <rect x="330" y="470" width="120" height="70" rx="10" fill="#d6ff4f"/><rect x="346" y="488" width="88" height="10" rx="5" fill="${t.ink}" opacity="0.4"/><rect x="346" y="508" width="60" height="10" rx="5" fill="${t.ink}" opacity="0.4"/>`,
  solar: (t) => `
    <circle cx="430" cy="150" r="80" fill="#fff"/>
    ${Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<line x1="${430 + Math.cos(a) * 100}" y1="${150 + Math.sin(a) * 100}" x2="${430 + Math.cos(a) * 125}" y2="${150 + Math.sin(a) * 125}" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`; }).join("")}
    <g transform="translate(70 300) skewX(-18)">
      <rect width="420" height="230" rx="16" fill="${t.ink}"/>
      ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${18 + c * 100}" y="${18 + r * 70}" width="86" height="56" rx="6" fill="#7637eb" opacity="${0.7 + ((r + c) % 3) * 0.1}"/>`).join("")).join("")}
    </g>
    <rect x="200" y="530" width="20" height="40" fill="${t.ink}"/><rect x="380" y="530" width="20" height="40" fill="${t.ink}"/>`,
  cafe: (t) => `
    <circle cx="300" cy="320" r="230" fill="#ffffff" opacity="0.12"/>
    <path d="M150 240 h260 v150 a110 110 0 0 1 -110 110 h-40 a110 110 0 0 1 -110 -110z" fill="#fff"/>
    <path d="M410 270 h30 a55 55 0 0 1 0 110 h-34" stroke="#fff" stroke-width="26" fill="none"/>
    <rect x="110" y="505" width="340" height="22" rx="11" fill="${t.ink}"/>
    ${[210, 280, 350].map((x, i) => `<path d="M${x} 210 c-24 -30 24 -50 0 -90" stroke="${t.accent}" stroke-width="12" fill="none" stroke-linecap="round" opacity="${0.6 + i * 0.15}"/>`).join("")}
    <g transform="translate(470 470)"><circle r="56" fill="${t.accent}"/><path d="M0 18 l-22 -22 a13 13 0 0 1 22 -16 a13 13 0 0 1 22 16z" fill="${t.ink}"/></g>`,
  website: (t) => `
    <rect x="70" y="100" width="470" height="350" rx="26" fill="${t.card}"/>
    <rect x="70" y="100" width="470" height="54" rx="26" fill="${t.ink}" opacity="0.08"/>
    ${[100, 126, 152].map((x) => `<circle cx="${x}" cy="127" r="8" fill="${t.ink}" opacity="0.3"/>`).join("")}
    <rect x="105" y="190" width="230" height="22" rx="8" fill="${t.ink}"/>
    <rect x="105" y="224" width="180" height="22" rx="8" fill="${t.ink}"/>
    <rect x="105" y="270" width="210" height="10" rx="5" fill="${t.ink}" opacity="0.2"/>
    <rect x="105" y="290" width="170" height="10" rx="5" fill="${t.ink}" opacity="0.2"/>
    <rect x="105" y="330" width="130" height="40" rx="20" fill="#7637eb"/>
    <rect x="370" y="190" width="140" height="190" rx="16" fill="#ece6fa"/>
    ${[214, 256, 298].map((y) => `<rect x="388" y="${y}" width="104" height="28" rx="8" fill="#fff"/>`).join("")}
    <rect x="388" y="340" width="104" height="28" rx="8" fill="${t.ink}"/>
    <g transform="translate(440 500)"><circle r="70" fill="${t.accent}"/><path d="M-44 14 a46 46 0 0 1 88 0" stroke="${t.ink}" stroke-width="10" fill="none" stroke-linecap="round"/><line x1="0" y1="14" x2="26" y2="-18" stroke="${t.ink}" stroke-width="9" stroke-linecap="round"/></g>`,
};

function coverSvg(post) {
  const t = themes[post.cover.theme];
  const lines = wrap(post.title, 24).slice(0, 4);
  const size = lines.length > 3 ? 60 : 68;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  <defs>
    <radialGradient id="glow" cx="0.85" cy="0.15" r="0.65"><stop offset="0" stop-color="${t.glow}" stop-opacity="0.45"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient>
    <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a384fb"/><stop offset="1" stop-color="#5420a9"/></linearGradient>
  </defs>
  <rect width="1600" height="900" fill="${t.bg}"/>
  <rect width="1600" height="900" fill="url(#glow)"/>
  <g transform="translate(90 90)">
    <rect width="${esc(post.cover.label).length * 15 + 56}" height="52" rx="26" fill="${t.fg}" fill-opacity="0.1" stroke="${t.fg}" stroke-opacity="0.25"/>
    <circle cx="28" cy="26" r="7" fill="${t.accent}"/>
    <text x="46" y="34" font-family="Segoe UI, Arial" font-size="24" font-weight="600" fill="${t.fg}">${esc(post.cover.label)}</text>
  </g>
  ${lines.map((l, i) => `<text x="90" y="${300 + i * (size + 12)}" font-family="Segoe UI, Arial" font-size="${size}" font-weight="700" letter-spacing="-1.5" fill="${t.fg}">${esc(l)}</text>`).join("\n  ")}
  <text x="90" y="820" font-family="Segoe UI, Arial" font-size="26" font-weight="700" fill="${t.fg}">Advolv <tspan fill="${t.sub}" font-weight="400">Media · Ads that evolve as you grow</tspan></text>
  <g transform="translate(940 150)">${motifs[post.cover.motif](t)}</g>
</svg>`;
}

function loadEnv() {
  const env = {};
  for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) env[m[1]] = m[2].trim();
  }
  return env;
}

const outDir = "scripts/blog/covers";
mkdirSync(outDir, { recursive: true });

const covers = {};
for (const p of posts) {
  covers[p.slug] = await sharp(Buffer.from(coverSvg(p))).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer();
  writeFileSync(`${outDir}/${p.slug}.png`, covers[p.slug]);
}
console.log(`Rendered ${posts.length} covers to ${outDir}`);
if (coversOnly) process.exit(0);

const env = loadEnv();
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local");
const db = createClient(url, key, { auth: { persistSession: false } });

const rows = [];
for (const p of posts) {
  const path = `blog/${p.slug}.png`;
  const { error: upErr } = await db.storage.from("media").upload(path, covers[p.slug], { contentType: "image/png", upsert: true });
  if (upErr) throw new Error(`Upload failed for ${p.slug}: ${upErr.message}`);
  const { data } = db.storage.from("media").getPublicUrl(path);
  rows.push({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    content: p.content,
    cover_url: data.publicUrl,
    tags: p.tags,
    author: "Advolv Media Team",
    seo_title: p.title.length > 60 ? p.title.split(":")[0] : p.title,
    seo_description: p.excerpt.slice(0, 158),
    published: true,
    published_at: p.published_at,
  });
}

const { data: saved, error } = await db.from("posts").upsert(rows, { onConflict: "slug" }).select("slug");
if (error) throw new Error(`Saving posts failed: ${error.message}`);
console.log(`Published ${saved.length} posts:`);
for (const s of saved) console.log(" -", s.slug);
