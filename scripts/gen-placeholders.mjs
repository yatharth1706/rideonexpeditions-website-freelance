/**
 * Generates the placeholder artwork in public/img.
 *
 * These are stand-ins so the site ships self-contained (no external image
 * hosts, no missing-asset boxes). Replace the files with real photography and
 * everything else keeps working — the markup only relies on the aspect ratios
 * documented in lib/content.ts.
 *
 *   node scripts/gen-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "img");
mkdirSync(outDir, { recursive: true });

/** Deterministic PRNG so re-running the script produces identical files. */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

/**
 * A mountain ridge as a closed SVG path spanning the full width.
 * `base` is the horizon (0-1 of height), `amp` how tall the peaks reach.
 */
function ridge(width, height, { seed, base, amp, teeth }) {
  const rand = rng(seed);
  const step = width / teeth;
  const points = [];
  for (let i = 0; i <= teeth; i++) {
    const x = i * step;
    const jitter = rand();
    const peak = base - amp * (0.35 + jitter * 0.65);
    points.push([x, peak * height]);
  }
  const d = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  return `${d} L${width} ${height} L0 ${height} Z`;
}

function stars(width, height, { seed, count, maxY }) {
  const rand = rng(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = (rand() * width).toFixed(1);
    const y = (rand() * height * maxY).toFixed(1);
    const r = (rand() * 1.6 + 0.6).toFixed(2);
    const o = (rand() * 0.5 + 0.25).toFixed(2);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${o}"/>`;
  }
  return out;
}

/**
 * Scene = sky gradient + sun + N ridges fading into haze + optional ground.
 */
function scene({ width, height, seed, sky, sun, ridges, ground, withStars }) {
  const id = `g${seed}`;
  const layers = ridges
    .map((layer, i) =>
      `<path d="${ridge(width, height, { seed: seed + i * 97, ...layer })}" fill="${layer.fill}"/>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1">
${sky.map((c, i) => `<stop offset="${((i / (sky.length - 1)) * 100).toFixed(0)}%" stop-color="${c}"/>`).join("")}
</linearGradient>
<radialGradient id="${id}glow" cx="${sun.cx}" cy="${sun.cy}" r="0.55">
<stop offset="0%" stop-color="${sun.color}" stop-opacity="0.85"/>
<stop offset="55%" stop-color="${sun.color}" stop-opacity="0.18"/>
<stop offset="100%" stop-color="${sun.color}" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="${width}" height="${height}" fill="url(#${id}sky)"/>
${withStars ? stars(width, height, { seed: seed + 5, count: 90, maxY: 0.55 }) : ""}
<circle cx="${(sun.cx * width).toFixed(0)}" cy="${(sun.cy * height).toFixed(0)}" r="${(height * sun.r).toFixed(0)}" fill="${sun.color}" opacity="0.9"/>
<rect width="${width}" height="${height}" fill="url(#${id}glow)"/>
${layers}
${ground ? `<rect x="0" y="${(height * ground.y).toFixed(0)}" width="${width}" height="${height}" fill="${ground.fill}"/>` : ""}
</svg>`;
}

/** Palette per scene: sky stops, sun, ridge fills back-to-front. */
const palettes = {
  hero: {
    sky: ["#0a1020", "#20304f", "#7a4a52", "#d8763f", "#f0a45a"],
    sun: { cx: 0.62, cy: 0.45, r: 0.09, color: "#ffd8a0" },
    ridgeFills: ["#4a4f6b", "#333a55", "#232840", "#161a2c", "#0d1020"],
    ground: { y: 0.92, fill: "#0b0e18" },
  },
  dusk: {
    sky: ["#101a2e", "#2c3b5c", "#8a5560", "#e07a44"],
    sun: { cx: 0.3, cy: 0.55, r: 0.07, color: "#ffcf9b" },
    ridgeFills: ["#495071", "#333a58", "#1f2440", "#12162a"],
  },
  night: {
    sky: ["#050914", "#0d1730", "#1b2a4d", "#2f3f66"],
    sun: { cx: 0.75, cy: 0.28, r: 0.045, color: "#e8eeff" },
    ridgeFills: ["#2a3455", "#1c2440", "#12182e", "#0a0e1c"],
    withStars: true,
  },
  desert: {
    sky: ["#2a1a20", "#6b3a2c", "#c96a34", "#f0a761", "#f7d19a"],
    sun: { cx: 0.5, cy: 0.66, r: 0.1, color: "#fff0cc" },
    ridgeFills: ["#8a5136", "#6d3c2c", "#4c2a22", "#2e1a18"],
  },
  alpine: {
    sky: ["#0d1c2b", "#1e3b52", "#4a7f92", "#a9cbd1", "#e8f1f0"],
    sun: { cx: 0.2, cy: 0.3, r: 0.05, color: "#ffffff" },
    ridgeFills: ["#5d7f8e", "#3f5f70", "#2a4352", "#172a36"],
  },
  forest: {
    sky: ["#0a1512", "#14352a", "#2f6b4a", "#7fae7a", "#d9e6c3"],
    sun: { cx: 0.78, cy: 0.4, r: 0.05, color: "#fdffe0" },
    ridgeFills: ["#4a7355", "#33553f", "#20382c", "#12211a"],
  },
  coast: {
    sky: ["#0c1a2a", "#1c3c5c", "#4f7fa8", "#c9a06a", "#f2d2a0"],
    sun: { cx: 0.42, cy: 0.58, r: 0.08, color: "#ffe8bd" },
    ridgeFills: ["#41627f", "#2d4762", "#1d3145", "#101e2c" ],
  },
};

function build(name, { width, height, seed, palette, teeth = 12 }) {
  const p = palettes[palette];
  const count = p.ridgeFills.length;
  const svg = scene({
    width,
    height,
    seed,
    sky: p.sky,
    sun: p.sun,
    withStars: p.withStars,
    ground: p.ground,
    ridges: p.ridgeFills.map((fill, i) => ({
      fill,
      base: 0.5 + i * (0.34 / count),
      amp: 0.3 - i * (0.16 / count),
      teeth: teeth + i * 3,
    })),
  });
  writeFileSync(join(outDir, name), svg.replace(/\n/g, ""));
  return name;
}

const written = [
  build("hero.svg", { width: 1920, height: 1080, seed: 12, palette: "hero", teeth: 14 }),

  // Expedition cards — 4:3
  build("exp-himalaya.svg", { width: 1200, height: 900, seed: 31, palette: "alpine" }),
  build("exp-spiti.svg", { width: 1200, height: 900, seed: 47, palette: "dusk" }),
  build("exp-ladakh.svg", { width: 1200, height: 900, seed: 63, palette: "night" }),
  build("exp-rann.svg", { width: 1200, height: 900, seed: 79, palette: "desert" }),
  build("exp-northeast.svg", { width: 1200, height: 900, seed: 95, palette: "forest" }),
  build("exp-konkan.svg", { width: 1200, height: 900, seed: 111, palette: "coast" }),

  // About + gallery
  build("about.svg", { width: 1200, height: 1400, seed: 143, palette: "dusk", teeth: 9 }),
  build("gallery-1.svg", { width: 1000, height: 1250, seed: 201, palette: "alpine", teeth: 8 }),
  build("gallery-2.svg", { width: 1000, height: 700, seed: 217, palette: "desert", teeth: 10 }),
  build("gallery-3.svg", { width: 1000, height: 700, seed: 233, palette: "night", teeth: 10 }),
  build("gallery-4.svg", { width: 1000, height: 1250, seed: 249, palette: "forest", teeth: 8 }),
  build("gallery-5.svg", { width: 1000, height: 700, seed: 265, palette: "coast", teeth: 10 }),
  build("gallery-6.svg", { width: 1000, height: 700, seed: 281, palette: "hero", teeth: 10 }),
];

console.log(`Wrote ${written.length} files to public/img`);
