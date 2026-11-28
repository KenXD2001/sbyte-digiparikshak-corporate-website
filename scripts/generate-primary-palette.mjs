/**
 * Generates a primary-50..950 palette anchored on the Digi Parikshak brand
 * colour rgb(36, 106, 244) = #246AF4.
 *
 * Method: convert the anchor to OKLCH, then reuse Tailwind v4's default blue
 * lightness ramp (a well-tested, WCAG-friendly progression) with the anchor's
 * own hue and a chroma curve scaled to the anchor.
 */

/* ---------- sRGB <-> OKLab/OKLCH ---------- */

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(c) {
  return c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;
}

function hexToRgb(hex) {
  const v = hex.replace("#", "");
  return [
    parseInt(v.slice(0, 2), 16) / 255,
    parseInt(v.slice(2, 4), 16) / 255,
    parseInt(v.slice(4, 6), 16) / 255,
  ];
}

function rgbToHex([r, g, b]) {
  const to = (x) =>
    Math.round(Math.min(1, Math.max(0, x)) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${to(r)}${to(g)}${to(b)}`;
}

function rgbToOklab([r, g, b]) {
  const R = srgbToLinear(r);
  const G = srgbToLinear(g);
  const B = srgbToLinear(b);

  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);

  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabToRgb([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

function oklchToRgb(L, C, H) {
  const h = (H * Math.PI) / 180;
  return oklabToRgb([L, C * Math.cos(h), C * Math.sin(h)]);
}

/* ---------- Palette definition ---------- */

const ANCHOR = "#246AF4"; // rgb(36, 106, 244)

const [anchorL, anchorC, HUE] = (() => {
  const [L, a, b] = rgbToOklab(hexToRgb(ANCHOR));
  const C = Math.sqrt(a * a + b * b);
  const H = (Math.atan2(b, a) * 180) / Math.PI;
  return [L, C, H];
})();

// Tailwind v4 default blue — lightness ramp + chroma shape
const BLUE = {
  50: [0.97, 0.014, 254.604],
  100: [0.932, 0.032, 255.585],
  200: [0.882, 0.059, 254.128],
  300: [0.809, 0.105, 251.813],
  400: [0.707, 0.165, 254.624],
  500: [0.623, 0.214, 259.815],
  600: [0.546, 0.245, 262.881],
  700: [0.488, 0.243, 264.376],
  800: [0.424, 0.199, 265.638],
  900: [0.379, 0.146, 265.522],
  950: [0.282, 0.091, 267.935],
};

const CHROMA_SCALE = anchorC / BLUE[600][1];

function clampChroma(L, C, h) {
  // Reduce chroma until the colour is inside the sRGB gamut.
  let lo = 0;
  let hi = C;
  for (let i = 0; i < 28; i++) {
    const mid = (lo + hi) / 2;
    const rgb = oklchToRgb(L, mid, h);
    const inGamut = rgb.every((c) => c >= -0.001 && c <= 1.001);
    if (inGamut) lo = mid;
    else hi = mid;
  }
  return lo;
}

const lines = [];
for (const [step, [L, C]] of Object.entries(BLUE)) {
  // Step 600 is the anchor itself.
  const useL = step === "600" ? anchorL : L;
  const useC = step === "600" ? anchorC : C * CHROMA_SCALE;
  const clamped = clampChroma(useL, useC, HUE);
  const hex = rgbToHex(oklchToRgb(useL, clamped, HUE));
  const rgb = hexToRgb(hex).map((c) => Math.round(c * 255));
  lines.push(
    `  --color-primary-${step}: ${hex}; /* rgb(${rgb.join(", ")}) */`,
  );
}

console.log(`anchor: ${ANCHOR}  oklch(${anchorL.toFixed(3)} ${anchorC.toFixed(3)} ${HUE.toFixed(1)})`);
console.log(lines.join("\n"));
