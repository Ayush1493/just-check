// The Advolv mark (from the official logo): a navy "A" crossed by a violet-to-magenta swoosh.
// Drawn in a 700x700 box starting at (20, 42). Keep src/components/icons.tsx LogoMark in sync.
export const BODY = "M430 62 L614 632 L500 650 L405 268 L292 498 L140 572 Z";
export const SWOOSH =
  "M52 722 C95 660 125 600 152 556 C260 494 420 432 525 384 C590 352 632 318 660 283 C682 296 688 328 674 346 C624 416 528 458 434 502 C338 548 294 602 246 652 C192 704 124 722 52 722 Z";
export const NAVY = "#33264f";
const SQUIRCLE = "M256 0C460 0 512 52 512 256S460 512 256 512 0 460 0 256 52 0 256 0Z";

/**
 * Mark content in a 512x512 box.
 * tone: "dark" (navy A, for light backgrounds) or "light" (white A, for dark backgrounds)
 * bg:   "none" | "squircle" (white rounded tile) | "square" (white full square)
 */
export const markBody = (id = "am", { tone = "dark", bg = "none", pad = 0 } = {}) => {
  const scale = (512 - pad * 2) / 700;
  const tile =
    bg === "squircle" ? `<path d="${SQUIRCLE}" fill="#ffffff"/>` : bg === "square" ? `<rect width="512" height="512" fill="#ffffff"/>` : "";
  return `
  <defs><linearGradient id="${id}s" x1="52" y1="722" x2="680" y2="290" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7332cc"/><stop offset="1" stop-color="#c452c6"/></linearGradient></defs>
  ${tile}
  <g transform="translate(${pad} ${pad}) scale(${scale}) translate(-20 -42)">
    <path d="${BODY}" fill="${tone === "light" ? "#ffffff" : NAVY}"/>
    <path d="${SWOOSH}" fill="url(#${id}s)"/>
  </g>`;
};

export const markSvg = (size, opts) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">${markBody("am", opts)}</svg>`;
