/* Generates brand-safe product placeholder artwork for Rajbhog.
   Run: node assets/images/make-placeholders.js
   Replace these SVGs with real product photography when available. */
const fs = require("fs");
const path = require("path");
const OUT = __dirname;

const CREAM = "#FFF9F3";
const MAROON = "#4f1100";
const RUST = "#a53c16";
const GOLD = "#F8B61C";
const SAND = "#f2e6d9";

const frame = (bg, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
<rect width="400" height="400" fill="${bg}"/>
${inner}
</svg>`;

// Repeating subtle dot texture
const dots = (color, op = 0.07) => `<defs><pattern id="d" width="28" height="28" patternUnits="userSpaceOnUse">
<circle cx="6" cy="6" r="2" fill="${color}" opacity="${op}"/></pattern></defs>
<rect width="400" height="400" fill="url(#d)"/>`;

const art = {
  // Round mithai pieces on a plate
  sweets: frame(CREAM, `${dots(MAROON)}
    <circle cx="200" cy="210" r="118" fill="${SAND}"/>
    <circle cx="200" cy="210" r="100" fill="#fff"/>
    <circle cx="163" cy="185" r="30" fill="${GOLD}"/>
    <circle cx="237" cy="185" r="30" fill="${RUST}"/>
    <circle cx="200" cy="245" r="30" fill="${GOLD}"/>
    <circle cx="163" cy="185" r="7" fill="${MAROON}" opacity=".35"/>
    <circle cx="237" cy="185" r="7" fill="#fff" opacity=".5"/>
    <circle cx="200" cy="245" r="7" fill="${MAROON}" opacity=".35"/>
    <text x="200" y="358" font-family="Hanken Grotesk,sans-serif" font-size="19" font-weight="600" fill="${MAROON}" text-anchor="middle" opacity=".55">Mithai</text>`),

  // Stacked diamond namkeen / mathi
  namkeen: frame(SAND, `${dots(MAROON, .06)}
    <g transform="translate(200 200)">
      <rect x="-58" y="-58" width="116" height="116" rx="14" fill="${GOLD}" transform="rotate(45)"/>
      <rect x="-38" y="-38" width="76" height="76" rx="10" fill="${CREAM}" transform="rotate(45)"/>
      <rect x="-18" y="-18" width="36" height="36" rx="6" fill="${RUST}" transform="rotate(45)"/>
    </g>
    <circle cx="96" cy="108" r="13" fill="${RUST}" opacity=".5"/>
    <circle cx="308" cy="120" r="9" fill="${MAROON}" opacity=".35"/>
    <circle cx="112" cy="300" r="10" fill="${MAROON}" opacity=".3"/>
    <circle cx="298" cy="292" r="14" fill="${RUST}" opacity=".45"/>
    <text x="200" y="358" font-family="Hanken Grotesk,sans-serif" font-size="19" font-weight="600" fill="${MAROON}" text-anchor="middle" opacity=".55">Namkeen</text>`),

  // Gift hamper box with ribbon
  hamper: frame(CREAM, `${dots(MAROON)}
    <rect x="96" y="168" width="208" height="132" rx="12" fill="${MAROON}"/>
    <rect x="96" y="168" width="208" height="34" rx="12" fill="${RUST}"/>
    <rect x="188" y="168" width="24" height="132" fill="${GOLD}"/>
    <path d="M200 168c-26-30-62-24-62-2 0 12 14 18 30 12" fill="none" stroke="${GOLD}" stroke-width="11" stroke-linecap="round"/>
    <path d="M200 168c26-30 62-24 62-2 0 12-14 18-30 12" fill="none" stroke="${GOLD}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="200" cy="168" r="12" fill="${GOLD}"/>
    <text x="200" y="358" font-family="Hanken Grotesk,sans-serif" font-size="19" font-weight="600" fill="${MAROON}" text-anchor="middle" opacity=".55">Gift Hamper</text>`),

  // Chaat bowl with toppings
  chaat: frame(SAND, `${dots(MAROON, .06)}
    <path d="M104 190h192l-22 96a26 26 0 0 1-26 21h-96a26 26 0 0 1-26-21z" fill="#fff"/>
    <rect x="96" y="176" width="208" height="20" rx="10" fill="${MAROON}"/>
    <circle cx="160" cy="228" r="18" fill="${GOLD}"/>
    <circle cx="205" cy="242" r="15" fill="${RUST}"/>
    <circle cx="246" cy="226" r="17" fill="${GOLD}"/>
    <circle cx="184" cy="266" r="11" fill="${RUST}" opacity=".7"/>
    <circle cx="224" cy="270" r="10" fill="${MAROON}" opacity=".45"/>
    <text x="200" y="358" font-family="Hanken Grotesk,sans-serif" font-size="19" font-weight="600" fill="${MAROON}" text-anchor="middle" opacity=".55">Chaat</text>`),

  // Kullhad / glass drink
  drinks: frame(CREAM, `${dots(MAROON)}
    <path d="M148 150h104l-14 150a20 20 0 0 1-20 18h-36a20 20 0 0 1-20-18z" fill="${RUST}"/>
    <path d="M156 178h88l-11 118a14 14 0 0 1-14 13h-38a14 14 0 0 1-14-13z" fill="${CREAM}"/>
    <ellipse cx="200" cy="152" rx="52" ry="13" fill="${GOLD}"/>
    <circle cx="182" cy="150" r="6" fill="#fff" opacity=".65"/>
    <circle cx="216" cy="154" r="4" fill="#fff" opacity=".5"/>
    <text x="200" y="358" font-family="Hanken Grotesk,sans-serif" font-size="19" font-weight="600" fill="${MAROON}" text-anchor="middle" opacity=".55">Beverage</text>`),

  // Cookie stack
  cookies: frame(SAND, `${dots(MAROON, .06)}
    <ellipse cx="200" cy="286" rx="86" ry="24" fill="${MAROON}" opacity=".12"/>
    <circle cx="200" cy="252" r="62" fill="${GOLD}"/>
    <circle cx="200" cy="212" r="62" fill="${RUST}"/>
    <circle cx="200" cy="172" r="62" fill="${GOLD}"/>
    <circle cx="184" cy="164" r="7" fill="${MAROON}" opacity=".45"/>
    <circle cx="214" cy="180" r="6" fill="${MAROON}" opacity=".45"/>
    <circle cx="206" cy="156" r="5" fill="${MAROON}" opacity=".35"/>
    <text x="200" y="358" font-family="Hanken Grotesk,sans-serif" font-size="19" font-weight="600" fill="${MAROON}" text-anchor="middle" opacity=".55">Bakery</text>`),

  // Wide festive hero banner
  hero: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
<defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#751e00"/><stop offset="0.55" stop-color="#4f1100"/><stop offset="1" stop-color="#2e0a00"/>
  </linearGradient>
  <pattern id="p" width="90" height="90" patternUnits="userSpaceOnUse">
    <circle cx="20" cy="20" r="3" fill="#F8B61C" opacity="0.16"/>
    <circle cx="65" cy="60" r="2" fill="#F8B61C" opacity="0.11"/>
  </pattern>
</defs>
<rect width="1600" height="900" fill="url(#g)"/>
<rect width="1600" height="900" fill="url(#p)"/>
<g opacity="0.5">
  <circle cx="220" cy="200" r="150" fill="#a53c16" opacity="0.35"/>
  <circle cx="1400" cy="720" r="200" fill="#a53c16" opacity="0.3"/>
  <circle cx="1330" cy="180" r="90" fill="#F8B61C" opacity="0.16"/>
  <circle cx="300" cy="740" r="120" fill="#F8B61C" opacity="0.12"/>
</g>
<g transform="translate(800 450)" opacity="0.22">
  <circle r="250" fill="none" stroke="#F8B61C" stroke-width="2"/>
  <circle r="190" fill="none" stroke="#F8B61C" stroke-width="1.5"/>
  <circle r="320" fill="none" stroke="#F8B61C" stroke-width="1"/>
</g>
</svg>`,
};

for (const [name, svg] of Object.entries(art)) {
  fs.writeFileSync(path.join(OUT, `${name}.svg`), svg.trim());
  console.log("wrote", name + ".svg");
}
