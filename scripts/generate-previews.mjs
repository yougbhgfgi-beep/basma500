// Generates lightweight, on-brand SVG cover art for the demo gallery.
// Run: node scripts/generate-previews.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "previews");
mkdirSync(out, { recursive: true });

const designs = [
  { slug: "pink-love", en: "Pink Love", ar: "حب وردي", cat: "LOVE & ROMANCE", from: "#3b0f22", mid: "#7a1f3d", to: "#c86b8a", accent: "#ffd9e4" },
  { slug: "love-experience", en: "Love Experience", ar: "تجربة حب", cat: "INTERACTIVE GIFT", from: "#3a0b13", mid: "#8a1f33", to: "#d9a05b", accent: "#f6e3b8" },
  { slug: "love-letter", en: "Love Letter", ar: "رسالة حب", cat: "LETTERS", from: "#3a1d0d", mid: "#7a4a21", to: "#d9a05b", accent: "#ffe7c2" },
  { slug: "friendship-memories", en: "Friendship Memories", ar: "ذكريات الصداقة", cat: "FRIENDSHIP", from: "#3b0f22", mid: "#8a2b4b", to: "#d98ba3", accent: "#ffe2eb" },
  { slug: "friendship-gift", en: "Friendship Gift", ar: "هدية صداقة", cat: "FRIENDSHIP", from: "#2a1608", mid: "#6d4320", to: "#c99659", accent: "#ffe9c9" },
  { slug: "birthday-gift", en: "Birthday Gift", ar: "هدية عيد ميلاد", cat: "BIRTHDAY", from: "#3b0f22", mid: "#9a2f50", to: "#d98ba3", accent: "#ffe2eb" },
  { slug: "love-story", en: "Love Story", ar: "قصة حب", cat: "MEMORIES", from: "#05060f", mid: "#0b1230", to: "#26335f", accent: "#e8cf9a" },
  { slug: "basma-love", en: "Basma Love", ar: "بصمة حب", cat: "LOVE & ROMANCE", from: "#4a0e18", mid: "#8a1f33", to: "#d9a05b", accent: "#ffe3b5" },
  { slug: "special-love", en: "Special Love", ar: "حب خاص", cat: "LOVE & ROMANCE", from: "#07070f", mid: "#141a33", to: "#3b2a55", accent: "#f3dfae" },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const svg = ({ en, ar, cat, from, mid, to, accent }) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1000" width="1200" height="1000" role="img" aria-label="${esc(en)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="glow" cx=".5" cy=".32" r=".62">
      <stop offset="0" stop-color="${accent}" stop-opacity=".28"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fdf0cf"/><stop offset=".5" stop-color="#d9b979"/><stop offset="1" stop-color="#a9853f"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="1000" fill="url(#bg)"/>
  <rect width="1200" height="1000" fill="url(#glow)"/>
  <g fill="${accent}" opacity=".16">
    <circle cx="170" cy="180" r="90"/><circle cx="1040" cy="140" r="130"/>
    <circle cx="950" cy="780" r="150"/><circle cx="220" cy="820" r="70"/>
  </g>
  <g fill="${accent}" opacity=".55" font-family="Georgia,serif">
    <text x="120" y="220" font-size="56">✦</text><text x="1010" y="300" font-size="38">✦</text>
    <text x="150" y="800" font-size="44">♥</text><text x="980" y="720" font-size="58">♥</text>
    <text x="600" y="760" font-size="26" text-anchor="middle">✦ ✦ ✦</text>
  </g>
  <rect x="70" y="70" width="1060" height="860" rx="46" fill="none" stroke="url(#gold)" stroke-opacity=".55" stroke-width="2"/>
  <rect x="92" y="92" width="1016" height="816" rx="34" fill="none" stroke="${accent}" stroke-opacity=".16" stroke-width="1"/>
  <text x="600" y="300" text-anchor="middle" fill="${accent}" opacity=".85" font-family="Georgia,'Times New Roman',serif" font-size="24" letter-spacing="12">${esc(cat)}</text>
  <text x="600" y="470" text-anchor="middle" fill="#fdf6ec" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="96">${esc(en)}</text>
  <text x="600" y="565" text-anchor="middle" fill="${accent}" font-family="'Segoe UI',Tahoma,sans-serif" font-size="42" opacity=".92">${esc(ar)}</text>
  <line x1="430" y1="620" x2="770" y2="620" stroke="${accent}" stroke-opacity=".45"/>
  <text x="600" y="690" text-anchor="middle" fill="#fdf6ec" opacity=".62" font-family="'Segoe UI',Tahoma,sans-serif" font-size="22" letter-spacing="2">معاينة من معرض بصمة ديزاين</text>
  <text x="600" y="880" text-anchor="middle" fill="url(#gold)" font-family="Georgia,'Times New Roman',serif" font-size="27" letter-spacing="9">BASMA DESIGN</text>
  <text x="600" y="915" text-anchor="middle" fill="${accent}" opacity=".6" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="19">Every Memory Has Its Own Signature</text>
</svg>
`;

for (const d of designs) writeFileSync(join(out, `${d.slug}.svg`), svg(d), "utf8");

// Hero backdrop: dark pine + gold bokeh, matching the site palette.
const hero = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1200" width="1920" height="1200" preserveAspectRatio="xMidYMid slice">
  <defs>
    <radialGradient id="h1" cx=".22" cy=".18" r=".7"><stop offset="0" stop-color="#1c6b50" stop-opacity=".75"/><stop offset="1" stop-color="#06201a" stop-opacity="0"/></radialGradient>
    <radialGradient id="h2" cx=".82" cy=".12" r=".6"><stop offset="0" stop-color="#8a2438" stop-opacity=".55"/><stop offset="1" stop-color="#06201a" stop-opacity="0"/></radialGradient>
    <radialGradient id="h3" cx=".5" cy=".95" r=".7"><stop offset="0" stop-color="#0a3428" stop-opacity=".85"/><stop offset="1" stop-color="#06201a" stop-opacity="0"/></radialGradient>
    <radialGradient id="bokeh" cx=".5" cy=".5"><stop offset="0" stop-color="#f6e6bd" stop-opacity=".75"/><stop offset=".45" stop-color="#e8cf9a" stop-opacity=".22"/><stop offset="1" stop-color="#e8cf9a" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1920" height="1200" fill="#06201a"/>
  <rect width="1920" height="1200" fill="url(#h1)"/>
  <rect width="1920" height="1200" fill="url(#h2)"/>
  <rect width="1920" height="1200" fill="url(#h3)"/>
  ${[
    [180, 220, 260, 0.5], [420, 140, 130, 0.3], [1560, 200, 300, 0.42], [1740, 520, 150, 0.3],
    [900, 120, 90, 0.2], [1320, 760, 220, 0.28], [300, 820, 180, 0.2], [1080, 980, 260, 0.25],
  ].map(([x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#bokeh)" opacity="${o}"/>`).join("\n  ")}
  <g fill="#f3dfae" opacity=".5">
    ${Array.from({ length: 70 }, (_, i) => {
      const x = ((i * 733) % 1880) + 20;
      const y = ((i * 487) % 1160) + 20;
      const r = (i % 4) * 0.9 + 0.8;
      return `<circle cx="${x}" cy="${y}" r="${r}"/>`;
    }).join("")}
  </g>
</svg>
`;

mkdirSync(join(root, "public", "images"), { recursive: true });
writeFileSync(join(root, "public", "images", "hero.svg"), hero, "utf8");

console.log(`Generated ${designs.length} previews + hero backdrop.`);
