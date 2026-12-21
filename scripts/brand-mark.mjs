// The Advolv "rising A" mark: the letter A with a growth line breaking out of it.
// Shared by scripts/brand-assets.mjs. Keep src/components/icons.tsx LogoMark in sync.
export const SQUIRCLE = "M256 0C460 0 512 52 512 256S460 512 256 512 0 460 0 256 52 0 256 0Z";
const A = "M140 404 256 116 372 404";
const LINE = "M100 344 204 282 262 314 369 220";
const HEAD = "M430 168 400 256 338 184Z";

/** Inner markup of the mark in a 512x512 box. `id` keeps gradient ids unique. */
export const markBody = (id = "am", { square = false } = {}) => `
  <defs><mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512"><path d="${A}" fill="none" stroke="#fff" stroke-width="66" stroke-linecap="round" stroke-linejoin="round"/></mask><radialGradient id="${id}g" cx="0.2" cy="0.12" r="0.95"><stop offset="0" stop-color="#7637eb" stop-opacity="0.75"/><stop offset="1" stop-color="#7637eb" stop-opacity="0"/></radialGradient></defs>
  ${square ? `<rect width="512" height="512" fill="#150c2a"/><rect width="512" height="512" fill="url(#${id}g)"/>` : `<path d="${SQUIRCLE}" fill="#150c2a"/><path d="${SQUIRCLE}" fill="url(#${id}g)"/>`}
  <path d="${A}" fill="none" stroke="#fff" stroke-width="66" stroke-linecap="round" stroke-linejoin="round"/>
  <g mask="url(#${id}m)"><path d="${LINE}" fill="none" stroke="#150c2a" stroke-width="80" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${HEAD}" fill="#150c2a" stroke="#150c2a" stroke-width="56" stroke-linejoin="round"/></g>
  <path d="${LINE}" fill="none" stroke="#d6ff4f" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${HEAD}" fill="#d6ff4f" stroke="#d6ff4f" stroke-width="16" stroke-linejoin="round"/>`;

export const markSvg = (size, opts) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">${markBody("am", opts)}</svg>`;
