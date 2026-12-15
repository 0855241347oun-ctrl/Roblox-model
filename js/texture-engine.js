/**
 * Roblox 3D Hoodie Studio — PBR Fabric Texture & Classic Template Export Engine
 *
 * Generates high-resolution procedural French terry / heavyweight fleece PBR maps
 * (diffuse front/back/sleeve/rib/lining + tileable bump & roughness maps) and
 * exports an authentic 585x559 px Roblox Classic Shirt Template PNG.
 */

// ---------------------------------------------------------------------------
// Curated Streetwear Hoodie Presets & Graphic Styles
// ---------------------------------------------------------------------------

export const GRAPHIC_PRESETS = [
  {
    id: 'street-obsidian',
    name: 'Obsidian Cyber',
    nameTh: 'สตรีท ออบซิเดียน',
    badge: 'Y2K',
    swatch: ['#14161f', '#6366f1', '#38bdf8'],
    defaults: {
      bodyColor: '#14161f',
      sleeveColor: '#14161f',
      ribColor: '#0e1017',
      liningColor: '#4f46e5',
      drawstringColor: '#e2e8f0',
      pocketColor: '#181b26',
      graphicId: 'cyber-grid',
      graphicColor: '#818cf8',
      fabricRoughness: 0.84,
      hoodUp: false,
    },
  },
  {
    id: 'tokyo-crimson',
    name: 'Tokyo Crimson',
    nameTh: 'โตเกียว คริมสัน',
    badge: 'JP',
    swatch: ['#1c1d24', '#be123c', '#f8fafc'],
    defaults: {
      bodyColor: '#1c1d24',
      sleeveColor: '#9f1239',
      ribColor: '#121318',
      liningColor: '#be123c',
      drawstringColor: '#f8fafc',
      pocketColor: '#22242d',
      graphicId: 'tokyo-crest',
      graphicColor: '#f43f5e',
      fabricRoughness: 0.85,
      hoodUp: false,
    },
  },
  {
    id: 'sage-minimal',
    name: 'Sage Minimal',
    nameTh: 'เสจ มินิมอล',
    badge: 'ESSENTIAL',
    swatch: ['#5f6f62', '#ebe4d5', '#2c352e'],
    defaults: {
      bodyColor: '#5f6f62',
      sleeveColor: '#58685b',
      ribColor: '#4c5b4f',
      liningColor: '#ebe4d5',
      drawstringColor: '#f3ede0',
      pocketColor: '#57665a',
      graphicId: 'studio-monolith',
      graphicColor: '#f3ede0',
      fabricRoughness: 0.88,
      hoodUp: false,
    },
  },
  {
    id: 'chrome-y2k',
    name: 'Chrome Y2K',
    nameTh: 'โครม วายทูเค',
    badge: 'ARCHIVE',
    swatch: ['#e7e4dc', '#64748b', '#0f172a'],
    defaults: {
      bodyColor: '#e7e4dc',
      sleeveColor: '#e1ded5',
      ribColor: '#d3cfc4',
      liningColor: '#1e293b',
      drawstringColor: '#1e293b',
      pocketColor: '#dfdcd2',
      graphicId: 'chrome-star',
      graphicColor: '#334155',
      fabricRoughness: 0.82,
      hoodUp: false,
    },
  },
  {
    id: 'neon-oni',
    name: 'Neon Oni',
    nameTh: 'นีออน โอนิ',
    badge: 'CYBER',
    swatch: ['#130e20', '#c026d3', '#a3e635'],
    defaults: {
      bodyColor: '#130e20',
      sleeveColor: '#171127',
      ribColor: '#0c0816',
      liningColor: '#a21caf',
      drawstringColor: '#bef264',
      pocketColor: '#1a142c',
      graphicId: 'neon-oni',
      graphicColor: '#a3e635',
      fabricRoughness: 0.83,
      hoodUp: false,
    },
  },
];

export const GRAPHIC_STYLES = [
  { id: 'cyber-grid', name: 'Cyber Grid Y2K', nameTh: 'ไซเบอร์ กริด Y2K' },
  { id: 'tokyo-crest', name: 'Tokyo Street Crest', nameTh: 'โตเกียว สตรีท เครสต์' },
  { id: 'studio-monolith', name: 'Minimal Atelier', nameTh: 'มินิมอล อะเทอลิเยร์' },
  { id: 'chrome-star', name: 'Chrome Tribal Star', nameTh: 'โครม สตาร์ วายทูเค' },
  { id: 'neon-oni', name: 'Cyber Oni Mask', nameTh: 'ไซเบอร์ โอนิ แมสก์' },
  { id: 'none', name: 'Clean Blank', nameTh: 'เรียบหรู (ไม่สกรีนลาย)' },
];

export const BASE_PATTERNS = [
  { id: 'none', name: 'Solid', nameTh: 'สีพื้นเรียบ' },
  { id: 'stripes-h', name: 'Horizontal Stripes', nameTh: 'ลายขวาง' },
  { id: 'stripes-v', name: 'Pinstripes', nameTh: 'ลายทางตรง' },
  { id: 'checker', name: 'Checkerboard', nameTh: 'ตารางหมากรุก' },
  { id: 'camo', name: 'Urban Camo', nameTh: 'ลายพรางสตรีท' },
  { id: 'tie-dye', name: 'Acid Tie-Dye', nameTh: 'ลายมัดย้อม' },
  { id: 'gradient', name: 'Two-Tone Fade', nameTh: 'ไล่เฉดทูโทน' },
  { id: 'halftone', name: 'Halftone Dots', nameTh: 'ลายจุดสตรีท' },
  { id: 'grid', name: 'Cyber Grid', nameTh: 'ตารางกริด' },
];

export const STICKER_LIBRARY = [
  { id: 'star', name: 'Y2K Star', nameTh: 'ดาว Y2K', defaultColor: '#f8fafc' },
  { id: 'lightning', name: 'Street Bolt', nameTh: 'สายฟ้า', defaultColor: '#facc15' },
  { id: 'heart', name: 'Chrome Heart', nameTh: 'หัวใจ', defaultColor: '#f43f5e' },
  { id: 'flame', name: 'Flame', nameTh: 'เปลวไฟ', defaultColor: '#fb923c' },
  { id: 'crown', name: 'Crown', nameTh: 'มงกุฎ', defaultColor: '#fbbf24' },
  { id: 'skull', name: 'Cyber Skull', nameTh: 'กะโหลก', defaultColor: '#e2e8f0' },
  { id: 'wings', name: 'Tribal Wings', nameTh: 'ปีกนางฟ้า', defaultColor: '#cbd5e1' },
  { id: 'smiley', name: 'Acid Smile', nameTh: 'หน้ายิ้มสตรีท', defaultColor: '#a3e635' },
  { id: 'cat', name: 'Cyber Cat', nameTh: 'แมวไซเบอร์', defaultColor: '#38bdf8' },
  { id: 'barcode', name: 'Barcode', nameTh: 'บาร์โค้ด', defaultColor: '#f8fafc' },
  { id: 'crosshair', name: 'Target', nameTh: 'เป้าเล็ง', defaultColor: '#818cf8' },
  { id: 'kanji-stamp', name: 'Tokyo Stamp', nameTh: 'ตราญี่ปุ่น', defaultColor: '#ef4444' },
];

const DEFAULT_OPTIONS = {
  garmentType: 'hoodie',
  bodyColor: '#14161f',
  sleeveColor: '#14161f',
  ribColor: '#0e1017',
  liningColor: '#4f46e5',
  drawstringColor: '#e2e8f0',
  pocketColor: '#181b26',
  graphicId: 'cyber-grid',
  graphicColor: '#818cf8',
  customImage: null,
  customScale: 1.0,
  customOffsetY: 0,
  fabricRoughness: 0.84,
  patternId: 'none',
  patternColor: '#ffffff',
  patternOpacity: 0.35,
  patternScale: 1.0,
  stickers: [],
};

const FONT_DISPLAY = '"Plus Jakarta Sans", "Inter", "Segoe UI", system-ui, sans-serif';
const FONT_MONO = '"JetBrains Mono", "Cascadia Code", "Consolas", monospace';
const FONT_JP = '"Noto Sans JP", "Yu Gothic UI", "Meiryo", "Plus Jakarta Sans", sans-serif';
const FONT_SERIF = '"Georgia", "Times New Roman", "Noto Serif", serif';

// ---------------------------------------------------------------------------
// Color & Deterministic PRNG Utilities
// ---------------------------------------------------------------------------

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function createPRNG(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function parseHexColor(hex, fallback = '#14161f') {
  const raw = typeof hex === 'string' && hex.trim() ? hex.trim() : fallback;
  const clean = raw.replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }
  return parseHexColor(fallback, '#14161f');
}

function rgbToHex({ r, g, b }) {
  const to2 = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${to2(r)}${to2(g)}${to2(b)}`;
}

function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: h * 360, s, l };
}

function hslToRgb({ h, s, l }) {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = clamp(s, 0, 1);
  const ln = clamp(l, 0, 1);

  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return {
    r: Math.round(hue2rgb(hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(hn) * 255),
    b: Math.round(hue2rgb(hn - 1 / 3) * 255),
  };
}

function relativeLuminance({ r, g, b }) {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function rgbaStr(hex, alpha = 1) {
  const { r, g, b } = parseHexColor(hex);
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1)})`;
}

function shiftColor(hex, { hShift = 0, sShift = 0, lShift = 0 } = {}) {
  const hsl = rgbToHsl(parseHexColor(hex));
  return rgbToHex(
    hslToRgb({
      h: hsl.h + hShift,
      s: clamp(hsl.s + sShift, 0, 1),
      l: clamp(hsl.l + lShift, 0.03, 0.97),
    }),
  );
}

/**
 * Derive a harmonious graphic palette from the user's selected ink & fabric color
 * so artwork stays crisp and expressive across both dark obsidian and pale bone hoodies.
 */
function buildGraphicPalette(graphicColor, bodyColor) {
  const bodyLum = relativeLuminance(parseHexColor(bodyColor));
  const inkLum = relativeLuminance(parseHexColor(graphicColor));
  const isLightFabric = bodyLum > 0.52;

  const primary = graphicColor;
  const secondary = shiftColor(graphicColor, {
    hShift: -42,
    sShift: 0.12,
    lShift: isLightFabric ? -0.1 : 0.1,
  });
  const neonCounter = shiftColor(graphicColor, {
    hShift: 158,
    sShift: 0.18,
    lShift: isLightFabric ? -0.06 : 0.04,
  });
  const bright = isLightFabric
    ? shiftColor(graphicColor, { lShift: -0.22, sShift: 0.05 })
    : shiftColor(graphicColor, { lShift: 0.24, sShift: 0.04 });
  const deep = isLightFabric
    ? shiftColor(graphicColor, { lShift: -0.35 })
    : shiftColor(graphicColor, { lShift: -0.24 });
  const contrastNeutral = isLightFabric ? '#0f172a' : '#f8fafc';
  const mutedNeutral = isLightFabric ? 'rgba(15, 23, 42, 0.62)' : 'rgba(241, 245, 249, 0.68)';

  return {
    primary,
    secondary,
    neonCounter,
    bright,
    deep,
    contrastNeutral,
    mutedNeutral,
    isLightFabric,
    inkLum,
    bodyColor,
  };
}

function isDrawableImage(img) {
  if (!img) return false;
  if (typeof HTMLImageElement !== 'undefined' && img instanceof HTMLImageElement) {
    return img.complete && img.naturalWidth > 0 && img.naturalHeight > 0;
  }
  if (typeof HTMLCanvasElement !== 'undefined' && img instanceof HTMLCanvasElement) {
    return img.width > 0 && img.height > 0;
  }
  if (typeof ImageBitmap !== 'undefined' && img instanceof ImageBitmap) {
    return img.width > 0 && img.height > 0;
  }
  return Boolean(img.width && img.height);
}

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

// ---------------------------------------------------------------------------
// Cached Procedural French Terry / Knit Micro-Weave Tiles
// ---------------------------------------------------------------------------

let _cachedTiles = null;

function getFabricTiles() {
  if (_cachedTiles) return _cachedTiles;

  // 1. 256x256 seamless heavyweight French terry knit height + micro-weave tile
  const tileSize = 256;
  const weaveLightCanvas = createCanvas(tileSize, tileSize);
  const weaveDarkCanvas = createCanvas(tileSize, tileSize);
  const bumpTileCanvas = createCanvas(tileSize, tileSize);
  const lCtx = weaveLightCanvas.getContext('2d');
  const dCtx = weaveDarkCanvas.getContext('2d');
  const bCtx = bumpTileCanvas.getContext('2d');

  const lImg = lCtx.createImageData(tileSize, tileSize);
  const dImg = dCtx.createImageData(tileSize, tileSize);
  const bImg = bCtx.createImageData(tileSize, tileSize);

  const rand = createPRNG(20260480);

  // Precompute soft low-frequency heather cloud grid (16x16 tiled bilinear)
  const gridN = 16;
  const cloud = new Float32Array(gridN * gridN);
  for (let i = 0; i < cloud.length; i++) {
    cloud[i] = rand();
  }
  const sampleCloud = (x, y) => {
    const gx = (x / tileSize) * gridN;
    const gy = (y / tileSize) * gridN;
    const x0 = Math.floor(gx) & (gridN - 1);
    const y0 = Math.floor(gy) & (gridN - 1);
    const x1 = (x0 + 1) & (gridN - 1);
    const y1 = (y0 + 1) & (gridN - 1);
    const fx = gx - Math.floor(gx);
    const fy = gy - Math.floor(gy);
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const c00 = cloud[y0 * gridN + x0];
    const c10 = cloud[y0 * gridN + x1];
    const c01 = cloud[y1 * gridN + x0];
    const c11 = cloud[y1 * gridN + x1];
    return (c00 * (1 - ux) + c10 * ux) * (1 - uy) + (c01 * (1 - ux) + c11 * ux) * uy;
  };

  for (let y = 0; y < tileSize; y++) {
    for (let x = 0; x < tileSize; x++) {
      // Classic French terry face knit: vertical jersey V-stitch wales (4px pitch) + diagonal twill slub
      const walePhase = (x % 4) / 4; // 0..0.75
      const coursePhase = ((y + ((x & 3) < 2 ? 0 : 2)) % 4) / 4;

      // V-stitch loop relief
      const vStitch =
        Math.sin(walePhase * Math.PI * 2) * 0.36 +
        Math.cos((coursePhase + (walePhase < 0.5 ? walePhase : 1 - walePhase)) * Math.PI * 2) *
          0.34;

      // Subtle diagonal heavyweight cotton twill weave
      const diag = Math.sin(((x + y) / 4) * Math.PI) * 0.14;
      // Micro yarn fuzz & cotton heather grain
      const grain = (rand() - 0.5) * 0.48;
      const heather = (sampleCloud(x, y) - 0.5) * 0.32;

      // Combined signed height in roughly [-1, 1]
      const h = clamp(vStitch * 0.58 + diag + grain * 0.42 + heather * 0.4, -1, 1);

      const idx = (y * tileSize + x) * 4;

      // Highlight mask (white with alpha where yarn crests catch light)
      const hiAlpha = h > 0 ? clamp(h * 115, 0, 120) : 0;
      lImg.data[idx] = 255;
      lImg.data[idx + 1] = 255;
      lImg.data[idx + 2] = 255;
      lImg.data[idx + 3] = hiAlpha;

      // Shadow mask (black with alpha inside knit valleys)
      const loAlpha = h < 0 ? clamp(-h * 135, 0, 135) : 0;
      dImg.data[idx] = 0;
      dImg.data[idx + 1] = 0;
      dImg.data[idx + 2] = 0;
      dImg.data[idx + 3] = loAlpha;

      // Bump heightfield [0..255] centered at 128
      const bumpVal = clamp(Math.round(128 + h * 92), 18, 245);
      bImg.data[idx] = bumpVal;
      bImg.data[idx + 1] = bumpVal;
      bImg.data[idx + 2] = bumpVal;
      bImg.data[idx + 3] = 255;
    }
  }

  lCtx.putImageData(lImg, 0, 0);
  dCtx.putImageData(dImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  // 2. 256x256 seamless interior waffle/loopback terry lining tile
  const liningTile = createCanvas(tileSize, tileSize);
  const linCtx = liningTile.getContext('2d');
  const linImg = linCtx.createImageData(tileSize, tileSize);
  const randLin = createPRNG(991133);
  for (let y = 0; y < tileSize; y++) {
    for (let x = 0; x < tileSize; x++) {
      // Chunkier waffle-loop terry interior weave (8px cell pitch)
      const wx = Math.cos((x / 8) * Math.PI * 2);
      const wy = Math.cos((y / 8) * Math.PI * 2);
      const loop = wx * wy * 0.55 + Math.sin(((x - y) / 4) * Math.PI) * 0.18;
      const fuzz = (randLin() - 0.5) * 0.36;
      const v = clamp(128 + (loop + fuzz) * 70, 20, 245);
      const idx = (y * tileSize + x) * 4;
      linImg.data[idx] = v;
      linImg.data[idx + 1] = v;
      linImg.data[idx + 2] = v;
      linImg.data[idx + 3] = 255;
    }
  }
  linCtx.putImageData(linImg, 0, 0);

  _cachedTiles = {
    weaveLightCanvas,
    weaveDarkCanvas,
    bumpTileCanvas,
    liningTile,
  };
  return _cachedTiles;
}

/**
 * Fills a canvas with a realistic heavyweight French terry fabric base whose
 * average border RGB accurately matches `hexColor` (avoiding panel seam mismatches)
 * while showcasing authentic tactile cotton knit micro-weave on both dark & light colors.
 */
function paintFleeceBase(ctx, width, height, hexColor, { seamShading = false, weaveStrength = 1.0 } = {}) {
  const { weaveLightCanvas, weaveDarkCanvas } = getFabricTiles();
  const rgb = parseHexColor(hexColor);
  const lum = relativeLuminance(rgb);

  ctx.save();
  ctx.fillStyle = rgbToHex(rgb);
  ctx.fillRect(0, 0, width, height);

  // Adaptive weave contrast: darker fabrics need slightly stronger yarn-crest highlights,
  // lighter fabrics need slightly stronger knit-valley shadows.
  const hiAlpha = clamp((0.16 + (1 - lum) * 0.14) * weaveStrength, 0.08, 0.34);
  const loAlpha = clamp((0.18 + lum * 0.18) * weaveStrength, 0.12, 0.38);

  const lightPat = ctx.createPattern(weaveLightCanvas, 'repeat');
  const darkPat = ctx.createPattern(weaveDarkCanvas, 'repeat');

  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = loAlpha;
  ctx.fillStyle = darkPat;
  ctx.fillRect(0, 0, width, height);

  ctx.globalAlpha = hiAlpha;
  ctx.fillStyle = lightPat;
  ctx.fillRect(0, 0, width, height);

  // Subtle organic woven sheen / soft torso drape shading (fades to 0 at edges so seams stay clean)
  if (seamShading) {
    const grad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.38,
      width * 0.08,
      width * 0.5,
      height * 0.45,
      width * 0.54,
    );
    grad.addColorStop(0, lum < 0.25 ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.055)');
    grad.addColorStop(0.65, 'rgba(255,255,255,0.0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle double-needle overlock shoulder / side seam detail (inset safely)
    ctx.strokeStyle = lum < 0.25 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.09)';
    ctx.lineWidth = Math.max(1.5, width * 0.002);
    ctx.setLineDash([width * 0.008, width * 0.006]);
    ctx.beginPath();
    ctx.moveTo(width * 0.05, height * 0.06);
    ctx.lineTo(width * 0.05, height * 0.94);
    ctx.moveTo(width * 0.95, height * 0.06);
    ctx.lineTo(width * 0.95, height * 0.94);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.restore();
}

/**
 * Applies subtle fabric grain over freshly printed screen-print ink so the graphic
 * looks bonded into the cotton fibers rather than floating flatly on top.
 */
function applyScreenPrintWeaveOverlay(ctx, x, y, w, h, strength = 0.14) {
  const { weaveDarkCanvas, weaveLightCanvas } = getFabricTiles();
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.globalAlpha = strength;
  ctx.fillStyle = ctx.createPattern(weaveDarkCanvas, 'repeat');
  ctx.fillRect(x, y, w, h);

  ctx.globalAlpha = strength * 0.45;
  ctx.fillStyle = ctx.createPattern(weaveLightCanvas, 'repeat');
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Vector Drawing Primitives (Crisp Streetwear Geometry — Zero Emojis)
// ---------------------------------------------------------------------------

function drawTrackedText(ctx, text, x, y, tracking = 0, align = 'center', maxWidth = Infinity) {
  const chars = Array.from(text);
  if (chars.length === 0) return;

  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const glyphSum = widths.reduce((acc, w) => acc + w, 0);
  const gaps = Math.max(0, chars.length - 1);

  let effectiveTracking = tracking;
  let totalWidth = glyphSum + effectiveTracking * gaps;
  let fitScale = 1;

  if (Number.isFinite(maxWidth) && maxWidth > 0 && totalWidth > maxWidth) {
    // First tighten tracking gently before applying uniform non-distorting scale
    if (gaps > 0 && tracking > 0) {
      const neededTracking = (maxWidth - glyphSum) / gaps;
      effectiveTracking = clamp(neededTracking, tracking * 0.25, tracking);
      totalWidth = glyphSum + effectiveTracking * gaps;
    }
    if (totalWidth > maxWidth) {
      fitScale = maxWidth / totalWidth;
    }
  }

  ctx.save();
  ctx.translate(x, y);
  if (fitScale < 1) {
    ctx.scale(fitScale, fitScale);
  }

  let cursor = 0;
  if (align === 'center') cursor = -totalWidth / 2;
  else if (align === 'right') cursor = -totalWidth;

  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursor, 0);
    cursor += widths[i] + effectiveTracking;
  }
  ctx.restore();
}

function drawFourPointStar(ctx, cx, cy, outerR, innerR, rotation = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, -outerR);
  ctx.quadraticCurveTo(innerR * 0.35, -innerR * 0.35, outerR, 0);
  ctx.quadraticCurveTo(innerR * 0.35, innerR * 0.35, 0, outerR);
  ctx.quadraticCurveTo(-innerR * 0.35, innerR * 0.35, -outerR, 0);
  ctx.quadraticCurveTo(-innerR * 0.35, -innerR * 0.35, 0, -outerR);
  ctx.closePath();
  ctx.restore();
}

function drawEightPointStar(ctx, cx, cy, outerR, midR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8 - Math.PI / 2;
    const r = i % 4 === 0 ? outerR : i % 2 === 0 ? midR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawCornerBrackets(ctx, x, y, w, h, len, lineWidth, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'square';
  ctx.beginPath();
  // Top-left
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y);
  ctx.lineTo(x + len, y);
  // Top-right
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + len);
  // Bottom-right
  ctx.moveTo(x + w, y + h - len);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w - len, y + h);
  // Bottom-left
  ctx.moveTo(x + len, y + h);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x, y + h - len);
  ctx.stroke();
  ctx.restore();
}

function drawBarcode(ctx, x, y, w, h, seed, color) {
  const rand = createPRNG(seed);
  ctx.save();
  ctx.fillStyle = color;
  let cx = x;
  while (cx < x + w - 2) {
    const barW = Math.max(1.5, Math.floor(rand() * 4.5 + 1.5) * (w / 110));
    const gapW = Math.max(1.5, Math.floor(rand() * 3.5 + 1.5) * (w / 110));
    if (cx + barW <= x + w) {
      ctx.fillRect(cx, y, barW, h);
    }
    cx += barW + gapW;
  }
  ctx.restore();
}

function drawCrosshair(ctx, cx, cy, r, color, lineWidth = 2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx - r * 0.25, cy);
  ctx.moveTo(cx + r * 0.25, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy - r * 0.25);
  ctx.moveTo(cx, cy + r * 0.25);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
  ctx.restore();
}

function drawHalftoneDisc(ctx, cx, cy, radius, spacing, color, maxDotRatio = 0.42) {
  ctx.save();
  ctx.fillStyle = color;
  for (let y = -radius; y <= radius; y += spacing) {
    for (let x = -radius; x <= radius; x += spacing) {
      const dist = Math.hypot(x, y);
      if (dist <= radius) {
        const t = 1 - dist / radius;
        const r = spacing * maxDotRatio * (0.25 + 0.75 * t);
        ctx.beginPath();
        ctx.arc(cx + x, cy + y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Streetwear Artwork Renderers (Front Chest + Oversized Back + Sleeve Accent)
// Each renderer draws inside a normalized local box `(x, y, w, h)` so it scales
// identically onto both 1024x1024 3D PBR maps and the 585x559 Classic PNG!
// ---------------------------------------------------------------------------

function renderFrontGraphic(ctx, graphicId, palette, box) {
  if (!graphicId || graphicId === 'none') return;
  const { x, y, w, h } = box;
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  const s = Math.min(w, h);

  ctx.save();
  ctx.textBaseline = 'middle';

  switch (graphicId) {
    case 'cyber-grid': {
      // Sleek wide Y2K cyber chest bar + chrome 4-point nova stars + micro spec
      const barY = cy - s * 0.04;

      // Subtle glowing halo behind emblem
      const glow = ctx.createRadialGradient(cx, barY, s * 0.02, cx, barY, s * 0.46);
      glow.addColorStop(0, rgbaStr(palette.primary, 0.24));
      glow.addColorStop(0.6, rgbaStr(palette.secondary, 0.08));
      glow.addColorStop(1, rgbaStr(palette.primary, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(x, y, w, h);

      // Horizontal technical rule lines
      ctx.strokeStyle = rgbaStr(palette.primary, 0.6);
      ctx.lineWidth = Math.max(1, s * 0.004);
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.49, barY - s * 0.145);
      ctx.lineTo(cx + s * 0.49, barY - s * 0.145);
      ctx.moveTo(cx - s * 0.49, barY + s * 0.145);
      ctx.lineTo(cx + s * 0.49, barY + s * 0.145);
      ctx.stroke();

      // Orbit ring behind center text
      ctx.save();
      ctx.translate(cx, barY);
      ctx.rotate(-0.18);
      ctx.strokeStyle = rgbaStr(palette.secondary, 0.72);
      ctx.lineWidth = Math.max(1.2, s * 0.006);
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.36, s * 0.11, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Flanking 4-point cyber stars
      ctx.fillStyle = palette.bright;
      drawFourPointStar(ctx, cx - s * 0.44, barY, s * 0.064, s * 0.02);
      ctx.fill();
      drawFourPointStar(ctx, cx + s * 0.44, barY, s * 0.064, s * 0.02);
      ctx.fill();

      // Bold Y2K display wordmark
      const textGrad = ctx.createLinearGradient(cx, barY - s * 0.08, cx, barY + s * 0.08);
      textGrad.addColorStop(0, palette.contrastNeutral);
      textGrad.addColorStop(0.55, palette.bright);
      textGrad.addColorStop(1, palette.primary);
      ctx.fillStyle = textGrad;
      ctx.font = `900 ${Math.round(s * 0.11)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'OBSIDIAN', cx, barY, s * 0.022, 'center', s * 0.68);

      // Micro metadata row
      ctx.fillStyle = palette.mutedNeutral;
      ctx.font = `700 ${Math.round(s * 0.032)}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'CYBERNETIC // SERIES 09 — R15', cx, barY + s * 0.21, s * 0.009, 'center', s * 0.88);

      // Mini corner crosshairs
      drawCrosshair(ctx, cx - s * 0.47, barY - s * 0.21, s * 0.026, palette.secondary, Math.max(1, s * 0.004));
      drawCrosshair(ctx, cx + s * 0.47, barY - s * 0.21, s * 0.026, palette.secondary, Math.max(1, s * 0.004));
      break;
    }

    case 'tokyo-crest': {
      // Left-chest Neo-Tokyo circular crest + varsity chest wordmark on right
      const emblemX = cx - s * 0.23;
      const emblemY = cy - s * 0.02;
      const r = s * 0.175;

      // Outer crimson ring
      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = Math.max(1.5, s * 0.012);
      ctx.beginPath();
      ctx.arc(emblemX, emblemY, r, 0, Math.PI * 2);
      ctx.stroke();

      // Inner rising sun disc
      ctx.fillStyle = palette.primary;
      ctx.beginPath();
      ctx.arc(emblemX, emblemY, r * 0.72, 0, Math.PI * 2);
      ctx.fill();

      // Negative-space speed slices across lower sun
      ctx.fillStyle = palette.bodyColor;
      ctx.fillRect(emblemX - r * 0.8, emblemY + r * 0.14, r * 1.6, r * 0.09);
      ctx.fillRect(emblemX - r * 0.8, emblemY + r * 0.34, r * 1.6, r * 0.09);

      // Minimal crisp Torii silhouette inside circle
      ctx.fillStyle = palette.contrastNeutral;
      const tw = r * 0.95;
      const th = r * 0.78;
      // Top curved lintel (kasagi)
      ctx.beginPath();
      ctx.moveTo(emblemX - tw * 0.62, emblemY - th * 0.48);
      ctx.quadraticCurveTo(emblemX, emblemY - th * 0.34, emblemX + tw * 0.62, emblemY - th * 0.48);
      ctx.lineTo(emblemX + tw * 0.54, emblemY - th * 0.3);
      ctx.quadraticCurveTo(emblemX, emblemY - th * 0.2, emblemX - tw * 0.54, emblemY - th * 0.3);
      ctx.closePath();
      ctx.fill();
      // Lower tie beam + twin pillars
      ctx.fillRect(emblemX - tw * 0.42, emblemY - th * 0.14, tw * 0.84, th * 0.11);
      ctx.fillRect(emblemX - tw * 0.31, emblemY - th * 0.3, tw * 0.13, th * 0.85);
      ctx.fillRect(emblemX + tw * 0.18, emblemY - th * 0.3, tw * 0.13, th * 0.85);

      // Right-side clean Japanese street lockup
      const tx = cx - s * 0.005;
      const maxTextW = s * 0.5;
      ctx.fillStyle = palette.contrastNeutral;
      ctx.font = `900 ${Math.round(s * 0.105)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'TOKYO', tx, emblemY - s * 0.055, s * 0.015, 'left', maxTextW);

      ctx.fillStyle = palette.primary;
      ctx.font = `800 ${Math.round(s * 0.052)}px ${FONT_JP}`;
      drawTrackedText(ctx, '東京 // 零参', tx, emblemY + s * 0.05, s * 0.012, 'left', maxTextW);

      ctx.fillStyle = palette.mutedNeutral;
      ctx.font = `700 ${Math.round(s * 0.028)}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'SHIBUYA VARSITY', tx, emblemY + s * 0.125, s * 0.008, 'left', maxTextW);
      break;
    }

    case 'studio-monolith': {
      // Refined luxury tonal minimal chest lockup
      const archX = cx;
      const archY = cy - s * 0.1;

      // Slender geometric atelier arch mark
      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = Math.max(1.5, s * 0.008);
      ctx.beginPath();
      ctx.arc(archX, archY, s * 0.075, Math.PI, 0);
      ctx.lineTo(archX + s * 0.075, archY + s * 0.07);
      ctx.lineTo(archX - s * 0.075, archY + s * 0.07);
      ctx.closePath();
      ctx.stroke();

      // Inner vertical pillar
      ctx.beginPath();
      ctx.moveTo(archX, archY - s * 0.04);
      ctx.lineTo(archX, archY + s * 0.07);
      ctx.stroke();

      // Clean high-fashion typography
      ctx.fillStyle = palette.primary;
      ctx.font = `800 ${Math.round(s * 0.088)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'ATELIER', cx, cy + s * 0.075, s * 0.036, 'center', w * 0.86);

      // Hairline divider
      ctx.strokeStyle = rgbaStr(palette.primary, 0.45);
      ctx.lineWidth = Math.max(1, s * 0.0035);
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.22, cy + s * 0.145);
      ctx.lineTo(cx + s * 0.22, cy + s * 0.145);
      ctx.stroke();

      ctx.fillStyle = rgbaStr(palette.primary, 0.78);
      ctx.font = `600 ${Math.round(s * 0.03)}px ${FONT_MONO}`;
      drawTrackedText(ctx, '480 GSM // STUDIO ARCHIVE', cx, cy + s * 0.195, s * 0.01, 'center', w * 0.86);
      break;
    }

    case 'chrome-star': {
      // Liquid-metal Y2K chrome tribal wings + faceted star across chest
      const sy = cy - s * 0.02;

      const chromeGrad = ctx.createLinearGradient(cx, sy - s * 0.16, cx, sy + s * 0.16);
      chromeGrad.addColorStop(0.0, palette.deep);
      chromeGrad.addColorStop(0.28, '#cbd5e1');
      chromeGrad.addColorStop(0.48, '#f8fafc');
      chromeGrad.addColorStop(0.56, palette.primary);
      chromeGrad.addColorStop(0.78, '#94a3b8');
      chromeGrad.addColorStop(1.0, palette.deep);

      // Symmetrical swept cyber-sigilism wings
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.translate(cx, sy);
        ctx.scale(dir, 1);

        ctx.beginPath();
        ctx.moveTo(s * 0.07, -s * 0.02);
        ctx.bezierCurveTo(s * 0.18, -s * 0.16, s * 0.34, -s * 0.18, s * 0.44, -s * 0.08);
        ctx.bezierCurveTo(s * 0.33, -s * 0.09, s * 0.23, -s * 0.04, s * 0.16, s * 0.01);
        ctx.bezierCurveTo(s * 0.26, s * 0.01, s * 0.36, s * 0.05, s * 0.41, s * 0.12);
        ctx.bezierCurveTo(s * 0.28, s * 0.11, s * 0.18, s * 0.06, s * 0.07, s * 0.035);
        ctx.closePath();

        ctx.fillStyle = chromeGrad;
        ctx.fill();
        ctx.strokeStyle = palette.deep;
        ctx.lineWidth = Math.max(1.2, s * 0.006);
        ctx.stroke();
        ctx.restore();
      }

      // Central faceted chrome 4-point star
      ctx.fillStyle = chromeGrad;
      drawFourPointStar(ctx, cx, sy, s * 0.165, s * 0.055);
      ctx.fill();
      ctx.strokeStyle = palette.deep;
      ctx.lineWidth = Math.max(1.4, s * 0.007);
      ctx.stroke();

      // Inner bright core diamond
      ctx.fillStyle = '#ffffff';
      drawFourPointStar(ctx, cx, sy, s * 0.06, s * 0.02);
      ctx.fill();

      // Chrome Y2K micro title underneath
      ctx.fillStyle = palette.primary;
      ctx.font = `900 ${Math.round(s * 0.046)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'CHROME // Y2K', cx, sy + s * 0.225, s * 0.022, 'center', w * 0.84);
      break;
    }

    case 'neon-oni': {
      // Angular Cyber-Oni horned crest on chest
      const oy = cy - s * 0.04;

      // Subtle neon back-glow
      const glow = ctx.createRadialGradient(cx, oy, s * 0.02, cx, oy, s * 0.34);
      glow.addColorStop(0, rgbaStr(palette.neonCounter, 0.26));
      glow.addColorStop(0.55, rgbaStr(palette.primary, 0.12));
      glow.addColorStop(1, rgbaStr(palette.primary, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(x, y, w, h);

      // Stylized twin cyber horns
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.translate(cx, oy);
        ctx.scale(dir, 1);

        ctx.beginPath();
        ctx.moveTo(s * 0.06, -s * 0.06);
        ctx.lineTo(s * 0.16, -s * 0.19);
        ctx.lineTo(s * 0.22, -s * 0.16);
        ctx.lineTo(s * 0.13, -s * 0.02);
        ctx.closePath();
        ctx.fillStyle = palette.neonCounter;
        ctx.fill();

        // Sharp cyber eye visor slash
        ctx.beginPath();
        ctx.moveTo(s * 0.04, s * 0.02);
        ctx.lineTo(s * 0.18, -s * 0.03);
        ctx.lineTo(s * 0.15, s * 0.045);
        ctx.lineTo(s * 0.04, s * 0.06);
        ctx.closePath();
        ctx.fillStyle = palette.primary;
        ctx.fill();
        ctx.restore();
      }

      // Forehead cyber diamond
      ctx.fillStyle = palette.primary;
      ctx.beginPath();
      ctx.moveTo(cx, oy - s * 0.12);
      ctx.lineTo(cx + s * 0.03, oy - s * 0.065);
      ctx.lineTo(cx, oy - s * 0.01);
      ctx.lineTo(cx - s * 0.03, oy - s * 0.065);
      ctx.closePath();
      ctx.fill();

      // Wordmark
      ctx.fillStyle = palette.contrastNeutral;
      ctx.font = `900 ${Math.round(s * 0.082)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'NEON ONI', cx, oy + s * 0.165, s * 0.022, 'center', w * 0.84);

      ctx.fillStyle = palette.primary;
      ctx.font = `700 ${Math.round(s * 0.032)}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'UNIT 07 // サイバー鬼', cx, oy + s * 0.235, s * 0.008, 'center', w * 0.84);
      break;
    }

    default:
      break;
  }

  ctx.restore();
}

function renderBackGraphic(ctx, graphicId, palette, box) {
  if (!graphicId || graphicId === 'none') return;
  const { x, y, w, h } = box;
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;
  const s = Math.min(w, h);

  ctx.save();
  ctx.textBaseline = 'middle';

  switch (graphicId) {
    case 'cyber-grid': {
      // Oversized Y2K Cyber Perspective Grid + Wireframe Meridian Globe + 8-Point Nova Star
      const pad = s * 0.04;
      drawCornerBrackets(ctx, x + pad, y + pad, w - pad * 2, h - pad * 2, s * 0.08, Math.max(1.5, s * 0.006), palette.primary);

      // Subtle atmospheric aura
      const aura = ctx.createRadialGradient(cx, cy - s * 0.02, s * 0.04, cx, cy - s * 0.02, s * 0.46);
      aura.addColorStop(0, rgbaStr(palette.primary, 0.3));
      aura.addColorStop(0.55, rgbaStr(palette.secondary, 0.12));
      aura.addColorStop(1, rgbaStr(palette.primary, 0));
      ctx.fillStyle = aura;
      ctx.fillRect(x, y, w, h);

      // Top oversized header
      ctx.fillStyle = palette.contrastNeutral;
      ctx.font = `900 ${Math.round(s * 0.105)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'OBSIDIAN', cx, y + s * 0.135, s * 0.026, 'center', (w - pad * 2) * 0.84);

      ctx.fillStyle = palette.secondary;
      ctx.font = `700 ${Math.round(s * 0.028)}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'CYBERNETIC STREETWEAR // ARCHIVE 2099', cx, y + s * 0.205, s * 0.008, 'center', (w - pad * 2) * 0.86);

      // Perspective synth grid behind lower half
      const horizonY = cy + s * 0.08;
      const gridBottom = y + h - s * 0.17;
      ctx.save();
      ctx.strokeStyle = rgbaStr(palette.primary, 0.48);
      ctx.lineWidth = Math.max(1, s * 0.0032);
      // Horizontal perspective lines
      for (let i = 0; i <= 6; i++) {
        const t = Math.pow(i / 6, 1.55);
        const ly = horizonY + (gridBottom - horizonY) * t;
        const halfW = s * (0.2 + 0.24 * t);
        ctx.beginPath();
        ctx.moveTo(cx - halfW, ly);
        ctx.lineTo(cx + halfW, ly);
        ctx.stroke();
      }
      // Converging vertical perspective rays
      for (let i = -5; i <= 5; i++) {
        const topX = cx + (i / 5) * s * 0.2;
        const botX = cx + (i / 5) * s * 0.44;
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(botX, gridBottom);
        ctx.stroke();
      }
      ctx.restore();

      // Halftone disc glow behind sphere
      drawHalftoneDisc(ctx, cx, cy - s * 0.01, s * 0.25, Math.max(4, s * 0.024), rgbaStr(palette.primary, 0.22));

      // Central wireframe meridian globe
      const globeY = cy - s * 0.015;
      const gr = s * 0.21;
      ctx.save();
      ctx.strokeStyle = palette.bright;
      ctx.lineWidth = Math.max(1.2, s * 0.005);
      ctx.beginPath();
      ctx.arc(cx, globeY, gr, 0, Math.PI * 2);
      ctx.stroke();

      // Longitude ellipses
      for (const rxFactor of [0.28, 0.62, 0.88]) {
        ctx.beginPath();
        ctx.ellipse(cx, globeY, gr * rxFactor, gr, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Latitude curves
      for (const lat of [-0.62, -0.32, 0, 0.32, 0.62]) {
        const ly = globeY + lat * gr;
        const halfChord = Math.sqrt(Math.max(0, 1 - lat * lat)) * gr;
        ctx.beginPath();
        ctx.moveTo(cx - halfChord, ly);
        ctx.lineTo(cx + halfChord, ly);
        ctx.stroke();
      }
      ctx.restore();

      // Twin tilted orbital cyber rings
      ctx.save();
      ctx.translate(cx, globeY);
      ctx.rotate(-0.34);
      ctx.strokeStyle = palette.secondary;
      ctx.lineWidth = Math.max(1.8, s * 0.009);
      ctx.beginPath();
      ctx.ellipse(0, 0, gr * 1.62, gr * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(0.68);
      ctx.strokeStyle = rgbaStr(palette.contrastNeutral, 0.72);
      ctx.lineWidth = Math.max(1.2, s * 0.0045);
      ctx.beginPath();
      ctx.ellipse(0, 0, gr * 1.48, gr * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Razor-sharp 8-point Y2K nova centerpiece
      const starGrad = ctx.createLinearGradient(cx, globeY - gr * 0.7, cx, globeY + gr * 0.7);
      starGrad.addColorStop(0, palette.contrastNeutral);
      starGrad.addColorStop(0.5, palette.bright);
      starGrad.addColorStop(1, palette.secondary);
      ctx.fillStyle = starGrad;
      drawEightPointStar(ctx, cx, globeY, gr * 0.78, gr * 0.44, gr * 0.14);
      ctx.fill();

      // Accent mini sparkle stars
      ctx.fillStyle = palette.contrastNeutral;
      drawFourPointStar(ctx, cx - gr * 1.45, globeY - gr * 0.52, s * 0.042, s * 0.013);
      ctx.fill();
      drawFourPointStar(ctx, cx + gr * 1.42, globeY + gr * 0.42, s * 0.036, s * 0.011);
      ctx.fill();

      // Footer technical bar + deterministic barcode
      const footY = y + h - s * 0.095;
      const footTextX = x + pad + s * 0.03;
      const barcodeX = x + w - pad - s * 0.24;
      const footMaxW = Math.max(s * 0.2, barcodeX - footTextX - s * 0.035);
      ctx.fillStyle = palette.mutedNeutral;
      ctx.font = `700 ${Math.round(s * 0.026)}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'SYS.480GSM // X:09 Y:26 // UGC-R15', footTextX, footY, s * 0.004, 'left', footMaxW);
      drawBarcode(ctx, barcodeX, footY - s * 0.025, s * 0.21, s * 0.048, 8472, palette.contrastNeutral);
      break;
    }

    case 'tokyo-crest': {
      // Bold Neo-Tokyo Streetwear Poster: Sliced Rising Sun + Torii Gate + Waves + Vertical JP Type
      const discY = cy - s * 0.01;
      const discR = s * 0.31;

      // Top bold display header
      ctx.fillStyle = palette.contrastNeutral;
      ctx.font = `900 ${Math.round(s * 0.115)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'TOKYO', cx, y + s * 0.115, s * 0.042, 'center', w * 0.82);

      // Rising sun disc
      const sunGrad = ctx.createLinearGradient(cx, discY - discR, cx, discY + discR);
      sunGrad.addColorStop(0, palette.bright);
      sunGrad.addColorStop(0.55, palette.primary);
      sunGrad.addColorStop(1, palette.deep);
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(cx, discY, discR, 0, Math.PI * 2);
      ctx.fill();

      // Outer concentric technical ring
      ctx.strokeStyle = rgbaStr(palette.contrastNeutral, 0.72);
      ctx.lineWidth = Math.max(1.2, s * 0.0045);
      ctx.beginPath();
      ctx.arc(cx, discY, discR * 1.11, 0, Math.PI * 2);
      ctx.stroke();

      // Negative-space speed slices across lower sun
      ctx.fillStyle = palette.bodyColor;
      const sliceYBase = discY + discR * 0.28;
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(
          cx - discR * 1.05,
          sliceYBase + i * discR * 0.17,
          discR * 2.1,
          discR * (0.045 + i * 0.018),
        );
      }

      // Stylized Mt. Fuji angular peak behind Torii
      ctx.fillStyle = palette.bodyColor;
      ctx.beginPath();
      ctx.moveTo(cx - discR * 0.92, discY + discR * 0.42);
      ctx.lineTo(cx - discR * 0.14, discY - discR * 0.18);
      ctx.lineTo(cx + discR * 0.14, discY - discR * 0.18);
      ctx.lineTo(cx + discR * 0.92, discY + discR * 0.42);
      ctx.closePath();
      ctx.fill();

      // Snowcap highlight on peak
      ctx.fillStyle = palette.contrastNeutral;
      ctx.beginPath();
      ctx.moveTo(cx - discR * 0.27, discY - discR * 0.04);
      ctx.lineTo(cx - discR * 0.14, discY - discR * 0.18);
      ctx.lineTo(cx + discR * 0.14, discY - discR * 0.18);
      ctx.lineTo(cx + discR * 0.27, discY - discR * 0.04);
      ctx.lineTo(cx + discR * 0.1, discY - discR * 0.09);
      ctx.lineTo(cx, discY - discR * 0.02);
      ctx.lineTo(cx - discR * 0.1, discY - discR * 0.09);
      ctx.closePath();
      ctx.fill();

      // Crisp Oversized Torii Gate centered over the disc
      const tw = discR * 1.25;
      const th = discR * 1.02;
      const ty = discY + discR * 0.06;

      ctx.fillStyle = palette.contrastNeutral;
      // Top kasagi lintel
      ctx.beginPath();
      ctx.moveTo(cx - tw * 0.62, ty - th * 0.46);
      ctx.quadraticCurveTo(cx, ty - th * 0.31, cx + tw * 0.62, ty - th * 0.46);
      ctx.lineTo(cx + tw * 0.53, ty - th * 0.27);
      ctx.quadraticCurveTo(cx, ty - th * 0.16, cx - tw * 0.53, ty - th * 0.27);
      ctx.closePath();
      ctx.fill();

      // Nuki crossbeam
      ctx.fillRect(cx - tw * 0.46, ty - th * 0.12, tw * 0.92, th * 0.095);
      // Center tablet (gakuzuka)
      ctx.fillRect(cx - tw * 0.055, ty - th * 0.24, tw * 0.11, th * 0.14);
      // Twin tapered pillars
      ctx.fillRect(cx - tw * 0.32, ty - th * 0.26, tw * 0.11, th * 0.72);
      ctx.fillRect(cx + tw * 0.21, ty - th * 0.26, tw * 0.11, th * 0.72);

      // Stylized geometric wave arcs beneath Torii
      ctx.strokeStyle = palette.contrastNeutral;
      ctx.lineWidth = Math.max(1.2, s * 0.005);
      for (let row = 0; row < 2; row++) {
        const wy = discY + discR * (0.64 + row * 0.14);
        const count = row === 0 ? 5 : 4;
        const arcR = discR * 0.18;
        const startX = cx - ((count - 1) * arcR * 1.5) / 2;
        for (let k = 0; k < count; k++) {
          ctx.beginPath();
          ctx.arc(startX + k * arcR * 1.5, wy, arcR, Math.PI * 1.12, Math.PI * 1.88);
          ctx.stroke();
        }
      }

      // Flanking vertical Japanese streetwear columns
      const leftCol = ['東', '京', '渋', '谷'];
      const rightCol = ['零', '参', '式', '街'];
      ctx.font = `900 ${Math.round(s * 0.062)}px ${FONT_JP}`;
      ctx.textAlign = 'center';
      for (let i = 0; i < 4; i++) {
        const vy = cy - s * 0.16 + i * s * 0.105;
        ctx.fillStyle = palette.contrastNeutral;
        ctx.fillText(leftCol[i], x + s * 0.09, vy);
        ctx.fillStyle = palette.primary;
        ctx.fillText(rightCol[i], x + w - s * 0.09, vy);
      }

      // Bottom framed banner + hanko seal stamp (guaranteed inner padding & seal clearance)
      const footY = y + h - s * 0.1;
      const sealS = s * 0.092;
      const bannerGap = s * 0.03;
      const bannerW = s * 0.6;
      const totalBannerW = bannerW + bannerGap + sealS;
      const bannerX = cx - totalBannerW * 0.5;
      const bannerY = footY - sealS * 0.5;

      ctx.strokeStyle = palette.primary;
      ctx.lineWidth = Math.max(1.4, s * 0.005);
      ctx.strokeRect(bannerX, bannerY, bannerW, sealS);

      ctx.fillStyle = palette.contrastNeutral;
      ctx.font = `800 ${Math.round(s * 0.03)}px ${FONT_MONO}`;
      drawTrackedText(
        ctx,
        'CRIMSON DIVISION // EST.26',
        bannerX + bannerW * 0.5,
        footY,
        s * 0.0045,
        'center',
        bannerW * 0.86,
      );

      // Red square hanko seal
      const sealX = bannerX + bannerW + bannerGap;
      const sealY = bannerY;
      ctx.fillStyle = palette.primary;
      ctx.fillRect(sealX, sealY, sealS, sealS);
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.round(sealS * 0.58)}px ${FONT_JP}`;
      ctx.textAlign = 'center';
      ctx.fillText('極', sealX + sealS * 0.5, sealY + sealS * 0.54);
      break;
    }

    case 'studio-monolith': {
      // High-Fashion Minimalist Architectural Monolith Back Print
      const framePad = s * 0.06;
      const ink = palette.primary;
      const inkSoft = rgbaStr(ink, 0.42);
      const inkMid = rgbaStr(ink, 0.72);

      // Editorial top typography
      ctx.fillStyle = ink;
      ctx.font = `800 ${Math.round(s * 0.082)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'ESSENTIALS', cx, y + s * 0.115, s * 0.036, 'center', w * 0.86);

      ctx.fillStyle = inkMid;
      ctx.font = `600 ${Math.round(s * 0.028)}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'ATELIER STUDIO // HEAVYWEIGHT FLEECE', cx, y + s * 0.175, s * 0.01, 'center', w * 0.88);

      // Architectural nested portal composition
      const archBaseY = cy + s * 0.24;
      const archTopY = cy - s * 0.12;
      const outerW = s * 0.27;

      // Outer thin rectangle frame
      ctx.strokeStyle = inkSoft;
      ctx.lineWidth = Math.max(1, s * 0.0038);
      ctx.strokeRect(cx - outerW * 1.24, archTopY - s * 0.1, outerW * 2.48, archBaseY - archTopY + s * 0.14);

      // Concentric architectural portals
      for (let i = 0; i < 4; i++) {
        const scale = 1 - i * 0.2;
        const aw = outerW * scale;
        const ay = archTopY + i * s * 0.035;
        ctx.strokeStyle = i === 0 ? ink : inkMid;
        ctx.lineWidth = Math.max(1.2, s * (i === 0 ? 0.007 : 0.0042));
        ctx.beginPath();
        ctx.arc(cx, ay + aw * 0.5, aw, Math.PI, 0);
        ctx.lineTo(cx + aw, archBaseY);
        ctx.lineTo(cx - aw, archBaseY);
        ctx.closePath();
        ctx.stroke();
      }

      // Golden-ratio compass arcs & axis line
      ctx.strokeStyle = inkSoft;
      ctx.lineWidth = Math.max(1, s * 0.003);
      ctx.beginPath();
      ctx.moveTo(cx, archTopY - s * 0.14);
      ctx.lineTo(cx, archBaseY + s * 0.07);
      ctx.moveTo(cx - outerW * 1.38, cy + s * 0.02);
      ctx.lineTo(cx + outerW * 1.38, cy + s * 0.02);
      ctx.stroke();

      // Solid minimal centerpiece circle
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(cx, cy + s * 0.02, s * 0.042, 0, Math.PI * 2);
      ctx.fill();

      // Subtle dot-matrix grid in top-left & bottom-right corners of frame
      ctx.fillStyle = inkMid;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          ctx.beginPath();
          ctx.arc(cx - outerW * 1.12 + c * s * 0.025, archTopY - s * 0.065 + r * s * 0.025, s * 0.0045, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Woven-label style specification footer (fitted cleanly inside box with generous padding)
      const labelY = y + h - s * 0.125;
      const labelX = x + framePad + s * 0.04;
      const labelW = w - (framePad + s * 0.04) * 2;
      const labelH = s * 0.102;
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.2, s * 0.004);
      ctx.strokeRect(labelX, labelY - labelH * 0.5, labelW, labelH);

      ctx.fillStyle = ink;
      ctx.font = `700 ${Math.round(s * 0.027)}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'NO. 04 // ROBLOX R15 TAILORED FIT', cx, labelY - labelH * 0.16, s * 0.0055, 'center', labelW * 0.88);
      ctx.fillStyle = inkMid;
      ctx.font = `600 ${Math.round(s * 0.022)}px ${FONT_MONO}`;
      drawTrackedText(ctx, '100% COMBED COTTON TERRY — 480 GSM', cx, labelY + labelH * 0.22, s * 0.005, 'center', labelW * 0.88);
      break;
    }

    case 'chrome-star': {
      // Massive Liquid-Chrome Y2K Tribal Star + Sweeping Cyber-Sigilism Wings + Tilted Orbit Ring
      const starY = cy - s * 0.01;

      // Subtle halftone stipple aura
      drawHalftoneDisc(ctx, cx, starY, s * 0.36, Math.max(5, s * 0.026), rgbaStr(palette.primary, 0.16), 0.35);

      const chromeGrad = ctx.createLinearGradient(cx - s * 0.25, starY - s * 0.32, cx + s * 0.25, starY + s * 0.32);
      chromeGrad.addColorStop(0.0, palette.deep);
      chromeGrad.addColorStop(0.18, '#94a3b8');
      chromeGrad.addColorStop(0.36, '#f8fafc');
      chromeGrad.addColorStop(0.5, palette.primary);
      chromeGrad.addColorStop(0.68, '#e2e8f0');
      chromeGrad.addColorStop(0.84, '#475569');
      chromeGrad.addColorStop(1.0, palette.deep);

      // Top & bottom archive display lettering
      ctx.fillStyle = palette.primary;
      ctx.font = `900 ${Math.round(s * 0.092)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'ARCHIVE', cx, y + s * 0.085, s * 0.034, 'center', s * 0.58);

      ctx.fillStyle = palette.mutedNeutral;
      ctx.font = `700 ${Math.round(s * 0.028)}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'LIQUID CHROME // EDITION 2000', cx, y + h - s * 0.075, s * 0.012, 'center', w * 0.86);

      // Sweeping symmetrical cyber-sigilism tribal wings (upper & lower blades)
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.translate(cx, starY);
        ctx.scale(dir, 1);

        // Main outer wing blade
        ctx.beginPath();
        ctx.moveTo(s * 0.08, -s * 0.04);
        ctx.bezierCurveTo(s * 0.16, -s * 0.26, s * 0.36, -s * 0.34, s * 0.46, -s * 0.18);
        ctx.bezierCurveTo(s * 0.36, -s * 0.21, s * 0.24, -s * 0.13, s * 0.18, -s * 0.01);
        ctx.bezierCurveTo(s * 0.29, -s * 0.06, s * 0.42, -s * 0.02, s * 0.47, s * 0.1);
        ctx.bezierCurveTo(s * 0.35, s * 0.06, s * 0.24, s * 0.08, s * 0.16, s * 0.06);
        ctx.bezierCurveTo(s * 0.27, s * 0.14, s * 0.34, s * 0.24, s * 0.33, s * 0.32);
        ctx.bezierCurveTo(s * 0.22, s * 0.24, s * 0.14, s * 0.16, s * 0.06, s * 0.07);
        ctx.closePath();

        ctx.fillStyle = chromeGrad;
        ctx.fill();
        ctx.strokeStyle = palette.deep;
        ctx.lineWidth = Math.max(1.4, s * 0.0065);
        ctx.stroke();

        // Inner specular highlight vein
        ctx.beginPath();
        ctx.moveTo(s * 0.12, -s * 0.04);
        ctx.quadraticCurveTo(s * 0.27, -s * 0.2, s * 0.41, -s * 0.17);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.lineWidth = Math.max(1, s * 0.004);
        ctx.stroke();

        ctx.restore();
      }

      // Tilted metallic orbit ring
      ctx.save();
      ctx.translate(cx, starY);
      ctx.rotate(-0.26);
      ctx.strokeStyle = palette.deep;
      ctx.lineWidth = Math.max(2.2, s * 0.015);
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.39, s * 0.115, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = Math.max(1.2, s * 0.006);
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.39, s * 0.115, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Central faceted 8-point liquid chrome star
      ctx.fillStyle = chromeGrad;
      drawEightPointStar(ctx, cx, starY, s * 0.26, s * 0.14, s * 0.055);
      ctx.fill();
      ctx.strokeStyle = palette.deep;
      ctx.lineWidth = Math.max(1.6, s * 0.007);
      ctx.stroke();

      // Inner bright bevel facets
      ctx.fillStyle = '#ffffff';
      drawFourPointStar(ctx, cx, starY, s * 0.14, s * 0.036);
      ctx.fill();
      ctx.fillStyle = palette.primary;
      drawFourPointStar(ctx, cx, starY, s * 0.07, s * 0.024, Math.PI / 4);
      ctx.fill();

      // Flanking micro stars
      ctx.fillStyle = palette.primary;
      drawFourPointStar(ctx, cx - s * 0.36, y + s * 0.085, s * 0.036, s * 0.012);
      ctx.fill();
      drawFourPointStar(ctx, cx + s * 0.36, y + s * 0.085, s * 0.036, s * 0.012);
      ctx.fill();
      break;
    }

    case 'neon-oni': {
      // Show-stopping Geometric Cyberpunk Oni Mask with Electric Lime & Magenta Dual-Tone Ink
      const maskY = cy - s * 0.01;
      const lime = palette.primary;
      const magenta = palette.neonCounter;

      // Dual neon radial aura
      const aura1 = ctx.createRadialGradient(cx, maskY - s * 0.04, s * 0.03, cx, maskY, s * 0.44);
      aura1.addColorStop(0, rgbaStr(magenta, 0.32));
      aura1.addColorStop(0.55, rgbaStr(lime, 0.12));
      aura1.addColorStop(1, rgbaStr(lime, 0));
      ctx.fillStyle = aura1;
      ctx.fillRect(x, y, w, h);

      // Cyber tech frame + diagonal hazard stripes at top corners
      const pad = s * 0.045;
      drawCornerBrackets(ctx, x + pad, y + pad, w - pad * 2, h - pad * 2, s * 0.085, Math.max(1.5, s * 0.0065), magenta);

      // Symmetrical Geometric Mecha-Oni Mask Construction
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.translate(cx, maskY);
        ctx.scale(dir, 1);

        // Sweeping curved Oni Horn (outer magenta, inner neon highlight)
        ctx.beginPath();
        ctx.moveTo(s * 0.075, -s * 0.14);
        ctx.quadraticCurveTo(s * 0.14, -s * 0.29, s * 0.26, -s * 0.37);
        ctx.quadraticCurveTo(s * 0.27, -s * 0.22, s * 0.18, -s * 0.09);
        ctx.closePath();
        ctx.fillStyle = magenta;
        ctx.fill();
        ctx.strokeStyle = palette.contrastNeutral;
        ctx.lineWidth = Math.max(1.2, s * 0.005);
        ctx.stroke();

        // Horn ridge stripe
        ctx.beginPath();
        ctx.moveTo(s * 0.11, -s * 0.16);
        ctx.quadraticCurveTo(s * 0.17, -s * 0.25, s * 0.23, -s * 0.32);
        ctx.strokeStyle = lime;
        ctx.lineWidth = Math.max(1.2, s * 0.005);
        ctx.stroke();

        // Upper brow armor plate
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.16);
        ctx.lineTo(s * 0.16, -s * 0.13);
        ctx.lineTo(s * 0.26, -s * 0.04);
        ctx.lineTo(s * 0.23, s * 0.05);
        ctx.lineTo(s * 0.09, -s * 0.02);
        ctx.lineTo(0, -s * 0.05);
        ctx.closePath();
        ctx.fillStyle = rgbaStr(palette.bodyColor, 0.85);
        ctx.fill();
        ctx.strokeStyle = lime;
        ctx.lineWidth = Math.max(1.4, s * 0.006);
        ctx.stroke();

        // Fierce slanted cyber visor eye
        ctx.beginPath();
        ctx.moveTo(s * 0.045, s * 0.015);
        ctx.lineTo(s * 0.2, -s * 0.045);
        ctx.lineTo(s * 0.18, s * 0.03);
        ctx.lineTo(s * 0.06, s * 0.055);
        ctx.closePath();
        ctx.fillStyle = lime;
        ctx.fill();

        // Inner eye slit core
        ctx.beginPath();
        ctx.moveTo(s * 0.08, s * 0.022);
        ctx.lineTo(s * 0.165, -s * 0.01);
        ctx.lineTo(s * 0.155, s * 0.022);
        ctx.closePath();
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Armored cheek & jaw plate
        ctx.beginPath();
        ctx.moveTo(s * 0.25, s * 0.06);
        ctx.lineTo(s * 0.29, s * 0.16);
        ctx.lineTo(s * 0.19, s * 0.27);
        ctx.lineTo(s * 0.07, s * 0.31);
        ctx.lineTo(0, s * 0.28);
        ctx.lineTo(0, s * 0.16);
        ctx.lineTo(s * 0.16, s * 0.11);
        ctx.closePath();
        ctx.fillStyle = rgbaStr(magenta, 0.22);
        ctx.fill();
        ctx.strokeStyle = magenta;
        ctx.lineWidth = Math.max(1.4, s * 0.006);
        ctx.stroke();

        // Circuit trace lines on cheek plate
        ctx.beginPath();
        ctx.moveTo(s * 0.23, s * 0.14);
        ctx.lineTo(s * 0.17, s * 0.18);
        ctx.lineTo(s * 0.17, s * 0.23);
        ctx.strokeStyle = lime;
        ctx.lineWidth = Math.max(1, s * 0.004);
        ctx.stroke();

        // Sharp lower Oni fang curving upward
        ctx.beginPath();
        ctx.moveTo(s * 0.095, s * 0.24);
        ctx.lineTo(s * 0.145, s * 0.125);
        ctx.lineTo(s * 0.155, s * 0.23);
        ctx.closePath();
        ctx.fillStyle = palette.contrastNeutral;
        ctx.fill();

        // Upper small fang
        ctx.beginPath();
        ctx.moveTo(s * 0.035, s * 0.14);
        ctx.lineTo(s * 0.06, s * 0.205);
        ctx.lineTo(s * 0.08, s * 0.14);
        ctx.closePath();
        ctx.fillStyle = palette.contrastNeutral;
        ctx.fill();

        // Glitch scan bars beside mask
        ctx.fillStyle = lime;
        ctx.fillRect(s * 0.31, -s * 0.09, s * 0.09, s * 0.012);
        ctx.fillStyle = magenta;
        ctx.fillRect(s * 0.33, -s * 0.065, s * 0.06, s * 0.008);
        ctx.fillRect(s * 0.31, s * 0.11, s * 0.08, s * 0.01);

        ctx.restore();
      }

      // Forehead cyber-sensor diamond & nasal bridge
      ctx.fillStyle = lime;
      ctx.beginPath();
      ctx.moveTo(cx, maskY - s * 0.19);
      ctx.lineTo(cx + s * 0.038, maskY - s * 0.12);
      ctx.lineTo(cx, maskY - s * 0.05);
      ctx.lineTo(cx - s * 0.038, maskY - s * 0.12);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = palette.contrastNeutral;
      ctx.lineWidth = Math.max(1.2, s * 0.005);
      ctx.beginPath();
      ctx.moveTo(cx, maskY - s * 0.02);
      ctx.lineTo(cx - s * 0.045, maskY + s * 0.095);
      ctx.lineTo(cx + s * 0.045, maskY + s * 0.095);
      ctx.closePath();
      ctx.stroke();

      // Gritted mecha teeth bar
      ctx.fillStyle = palette.contrastNeutral;
      for (let i = -2; i <= 2; i++) {
        ctx.fillRect(cx + i * s * 0.028 - s * 0.009, maskY + s * 0.165, s * 0.018, s * 0.05);
      }

      // Bottom bold cyber title + JP unit label
      ctx.fillStyle = lime;
      ctx.font = `900 ${Math.round(s * 0.092)}px ${FONT_DISPLAY}`;
      drawTrackedText(ctx, 'NEON ONI', cx, y + h - s * 0.13, s * 0.026, 'center', (w - pad * 2) * 0.82);

      ctx.fillStyle = palette.contrastNeutral;
      ctx.font = `700 ${Math.round(s * 0.03)}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'CYBERPUNK UNIT 07 // 鬼神モード', cx, y + h - s * 0.065, s * 0.008, 'center', (w - pad * 2) * 0.84);
      break;
    }

    default:
      break;
  }

  ctx.restore();
}

/**
 * Draws an uploaded custom logo / image cleanly centered in the chest safe zone,
 * supporting both normalized (-1..1) and percentage (-100..100) `customOffsetY` values.
 */
function renderCustomImage(ctx, customImage, { customScale = 1.0, customOffsetY = 0 }, box) {
  if (!isDrawableImage(customImage)) return;

  const scale = clamp(Number(customScale) || 1.0, 0.2, 2.6);
  const rawOffset = Number(customOffsetY) || 0;
  // Support normalized [-1, 1] or percentage [-100, 100] cleanly
  const normalizedOffset = Math.abs(rawOffset) <= 1.5 ? rawOffset : rawOffset / 100;

  const imgW = customImage.naturalWidth || customImage.width;
  const imgH = customImage.naturalHeight || customImage.height;
  const aspect = imgW / imgH;

  const baseMax = Math.min(box.w, box.h) * 0.72 * scale;
  let drawW = baseMax;
  let drawH = baseMax;
  if (aspect > 1) {
    drawH = baseMax / aspect;
  } else {
    drawW = baseMax * aspect;
  }

  const cx = box.x + box.w * 0.5;
  const cy = box.y + box.h * 0.5 + normalizedOffset * box.h * 0.48;

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(customImage, cx - drawW * 0.5, cy - drawH * 0.5, drawW, drawH);
  ctx.restore();
}

/**
 * Adds a subtle, cohesive graphic accent along the sleeve matching the active theme.
 */
function renderSleeveAccent(ctx, graphicId, palette, width, height) {
  if (!graphicId || graphicId === 'none') return;

  ctx.save();
  const cx = width * 0.5;

  switch (graphicId) {
    case 'cyber-grid': {
      // Sleek vertical techwear rail + twin chevrons down outer sleeve
      ctx.strokeStyle = rgbaStr(palette.primary, 0.72);
      ctx.lineWidth = Math.max(2, width * 0.008);
      ctx.beginPath();
      ctx.moveTo(cx, height * 0.14);
      ctx.lineTo(cx, height * 0.84);
      ctx.stroke();

      ctx.strokeStyle = rgbaStr(palette.secondary, 0.82);
      ctx.lineWidth = Math.max(2, width * 0.01);
      for (let i = 0; i < 3; i++) {
        const cy = height * (0.38 + i * 0.09);
        ctx.beginPath();
        ctx.moveTo(cx - width * 0.09, cy - height * 0.025);
        ctx.lineTo(cx, cy + height * 0.02);
        ctx.lineTo(cx + width * 0.09, cy - height * 0.025);
        ctx.stroke();
      }
      drawCrosshair(ctx, cx, height * 0.24, width * 0.045, palette.bright, Math.max(1.5, width * 0.005));
      break;
    }

    case 'tokyo-crest': {
      // Classic varsity twin arm stripes + crisp small diamond emblem
      ctx.fillStyle = rgbaStr(palette.contrastNeutral, 0.88);
      ctx.fillRect(0, height * 0.28, width, height * 0.036);
      ctx.fillRect(0, height * 0.35, width, height * 0.022);

      // Accent crimson stripe between
      ctx.fillStyle = rgbaStr(palette.primary, 0.9);
      ctx.fillRect(0, height * 0.322, width, height * 0.02);

      // Subtle forearm patch diamond
      ctx.fillStyle = palette.contrastNeutral;
      ctx.beginPath();
      ctx.moveTo(cx, height * 0.64);
      ctx.lineTo(cx + width * 0.055, height * 0.69);
      ctx.lineTo(cx, height * 0.74);
      ctx.lineTo(cx - width * 0.055, height * 0.69);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'studio-monolith': {
      // Ultra-minimal tonal cuff-side spec mark (two fine bars)
      ctx.fillStyle = rgbaStr(palette.primary, 0.55);
      ctx.fillRect(cx - width * 0.12, height * 0.78, width * 0.24, Math.max(2, height * 0.008));
      ctx.fillRect(cx - width * 0.08, height * 0.81, width * 0.16, Math.max(1.5, height * 0.005));
      break;
    }

    case 'chrome-star': {
      // Liquid-chrome Y2K stars running cleanly down the outer sleeve seam
      const grad = ctx.createLinearGradient(cx - width * 0.12, height * 0.22, cx + width * 0.12, height * 0.78);
      grad.addColorStop(0, palette.deep);
      grad.addColorStop(0.45, '#f8fafc');
      grad.addColorStop(0.6, palette.primary);
      grad.addColorStop(1, palette.deep);

      ctx.fillStyle = grad;
      ctx.strokeStyle = palette.deep;
      ctx.lineWidth = Math.max(1.2, width * 0.005);
      for (const [fy, r] of [
        [0.32, 0.085],
        [0.5, 0.115],
        [0.68, 0.085],
      ]) {
        drawFourPointStar(ctx, cx, height * fy, width * r, width * r * 0.3);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'neon-oni': {
      // Cyberpunk diagonal hazard chevrons & neon accent rail
      ctx.fillStyle = rgbaStr(palette.primary, 0.88);
      for (let i = 0; i < 4; i++) {
        const y0 = height * (0.28 + i * 0.075);
        ctx.beginPath();
        ctx.moveTo(cx - width * 0.13, y0);
        ctx.lineTo(cx + width * 0.13, y0 + height * 0.032);
        ctx.lineTo(cx + width * 0.13, y0 + height * 0.056);
        ctx.lineTo(cx - width * 0.13, y0 + height * 0.024);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = rgbaStr(palette.neonCounter, 0.88);
      ctx.fillRect(cx - width * 0.15, height * 0.22, width * 0.3, height * 0.016);
      ctx.fillRect(cx - width * 0.15, height * 0.62, width * 0.3, height * 0.016);
      break;
    }

    default:
      break;
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// Built-in Basic Fabric Patterns (9 Streetwear Base Patterns, LRU-Cached)
// ---------------------------------------------------------------------------

const _patternLayerCache = new Map();
const _stickerPreviewCache = new Map();

function drawOrganicCamoBlob(ctx, cx, cy, baseR, seed, lobes, irregularity) {
  const rand = createPRNG(seed);
  const steps = 22;
  const phase1 = rand() * Math.PI * 2;
  const phase2 = rand() * Math.PI * 2;
  const phase3 = rand() * Math.PI * 2;
  const stretchX = 0.78 + rand() * 0.65;
  const stretchY = 0.72 + rand() * 0.55;
  const rot = rand() * Math.PI * 2;
  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);

  const pts = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const radial =
      1 +
      Math.sin(a * lobes + phase1) * irregularity * 0.58 +
      Math.cos(a * (lobes + 1) + phase2) * irregularity * 0.34 +
      Math.sin(a * (lobes + 3) + phase3) * irregularity * 0.16;
    const lx = Math.cos(a) * baseR * radial * stretchX;
    const ly = Math.sin(a) * baseR * radial * stretchY;
    pts.push({
      x: cx + lx * cosR - ly * sinR,
      y: cy + lx * sinR + ly * cosR,
    });
  }

  ctx.beginPath();
  for (let i = 0; i < steps; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % steps];
    const mx = (curr.x + next.x) * 0.5;
    const my = (curr.y + next.y) * 0.5;
    if (i === 0) {
      const prev = pts[steps - 1];
      ctx.moveTo((prev.x + curr.x) * 0.5, (prev.y + curr.y) * 0.5);
    }
    ctx.quadraticCurveTo(curr.x, curr.y, mx, my);
  }
  ctx.closePath();
  ctx.fill();
}

function getOrBuildPatternLayer(patternId, patternColor, patternScale, width, height, unitSize) {
  const pScale = clamp(Number(patternScale) || 1.0, 0.4, 2.2);
  const colorHex = rgbToHex(parseHexColor(patternColor, '#ffffff'));
  const cacheKey = `${patternId}|${colorHex}|${pScale.toFixed(2)}|${width}x${height}|${Math.round(unitSize)}`;

  if (_patternLayerCache.has(cacheKey)) {
    return _patternLayerCache.get(cacheKey);
  }

  const layer = createCanvas(width, height);
  const ctx = layer.getContext('2d');
  const u = Math.max(32, unitSize || height);

  switch (patternId) {
    case 'stripes-h': {
      // Rugby / skate horizontal stripes with refined twin accent pinstripe
      const period = Math.max(8, u / (7.5 * pScale));
      const mainH = period * 0.46;
      const thinH = Math.max(1.5, period * 0.08);
      const secondary = shiftColor(colorHex, { lShift: -0.14 });
      for (let y = 0; y < height + period; y += period) {
        ctx.fillStyle = colorHex;
        ctx.fillRect(0, y, width, mainH);
        ctx.fillStyle = rgbaStr(secondary, 0.55);
        ctx.fillRect(0, y + mainH + period * 0.14, width, thinH);
      }
      break;
    }

    case 'stripes-v': {
      // Seamless varsity vertical pinstripes aligned cleanly to width
      const cols = Math.max(4, Math.round((width / u) * 14 * pScale));
      const period = width / cols;
      const boldW = Math.max(1.5, period * 0.24);
      const hairW = Math.max(1, period * 0.08);
      for (let i = 0; i < cols; i++) {
        const x = i * period;
        ctx.fillStyle = colorHex;
        ctx.fillRect(x, 0, boldW, height);
        ctx.fillStyle = rgbaStr(colorHex, 0.52);
        ctx.fillRect(x + boldW + period * 0.14, 0, hairW, height);
      }
      break;
    }

    case 'checker': {
      // Seamless skate checkerboard (even column count ensures clean cylindrical sleeve wrap)
      const rawCols = Math.max(2, Math.round((width / u) * 10 * pScale));
      const cols = Math.max(2, rawCols % 2 === 0 ? rawCols : rawCols + 1);
      const cellW = width / cols;
      const cellH = cellW;
      const rows = Math.ceil(height / cellH);
      ctx.fillStyle = colorHex;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if ((r + c) % 2 === 0) {
            ctx.fillRect(c * cellW, r * cellH, Math.ceil(cellW + 0.5), Math.ceil(cellH + 0.5));
          }
        }
      }
      break;
    }

    case 'camo': {
      // 3-tone organic streetwear urban camo wrapped horizontally for seamless sleeves
      const deepTone = shiftColor(colorHex, { lShift: -0.22, sShift: -0.05 });
      const midTone = colorHex;
      const hiTone = shiftColor(colorHex, { lShift: 0.2, sShift: 0.04 });

      const density = clamp(Math.round(pScale * pScale * 12 * (width / u)), 8, 36);
      const sizeFactor = 1 / pScale;

      const layers = [
        { count: Math.round(density * 1.15), rMin: 0.085, rMax: 0.16, fill: rgbaStr(deepTone, 0.72), lobes: 3, irr: 0.42, seed: 1011 },
        { count: Math.round(density * 1.35), rMin: 0.055, rMax: 0.115, fill: rgbaStr(midTone, 0.94), lobes: 4, irr: 0.48, seed: 2029 },
        { count: Math.round(density * 0.95), rMin: 0.032, rMax: 0.072, fill: rgbaStr(hiTone, 0.76), lobes: 3, irr: 0.52, seed: 3041 },
      ];

      for (const spec of layers) {
        const rand = createPRNG(spec.seed);
        ctx.fillStyle = spec.fill;
        for (let i = 0; i < spec.count; i++) {
          const bx = rand() * width;
          const by = rand() * height;
          const br = u * (spec.rMin + rand() * (spec.rMax - spec.rMin)) * sizeFactor;
          const blobSeed = spec.seed + i * 97;
          drawOrganicCamoBlob(ctx, bx, by, br, blobSeed, spec.lobes, spec.irr);
          // Wrap horizontally across seam for seamless sleeve tiling
          if (bx - br * 1.5 < 0) {
            drawOrganicCamoBlob(ctx, bx + width, by, br, blobSeed, spec.lobes, spec.irr);
          } else if (bx + br * 1.5 > width) {
            drawOrganicCamoBlob(ctx, bx - width, by, br, blobSeed, spec.lobes, spec.irr);
          }
        }
      }
      break;
    }

    case 'tie-dye': {
      // Swirling multi-tone acid streetwear tie-dye clouds + spiral bursts
      const dyeA = colorHex;
      const dyeB = shiftColor(colorHex, { hShift: 52, sShift: 0.14, lShift: 0.04 });
      const dyeC = shiftColor(colorHex, { hShift: -46, sShift: 0.1, lShift: -0.08 });
      const tones = [dyeA, dyeB, dyeC];
      const rand = createPRNG(51519);

      // Soft organic acid-wash nebula blooms
      const clouds = Math.max(10, Math.round(14 * pScale));
      for (let i = 0; i < clouds; i++) {
        const cx = rand() * width;
        const cy = rand() * height;
        const rad = (u * (0.18 + rand() * 0.24)) / Math.sqrt(pScale);
        const col = tones[i % tones.length];
        for (const ox of [0, -width, width]) {
          if (ox !== 0 && cx + ox + rad < 0) continue;
          if (ox !== 0 && cx + ox - rad > width) continue;
          const g = ctx.createRadialGradient(cx + ox, cy, rad * 0.05, cx + ox, cy, rad);
          g.addColorStop(0.0, rgbaStr(col, 0.72));
          g.addColorStop(0.45, rgbaStr(col, 0.34));
          g.addColorStop(0.75, rgbaStr(tones[(i + 1) % 3], 0.14));
          g.addColorStop(1.0, rgbaStr(col, 0));
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, width, height);
        }
      }

      // Signature spiral tie-dye vortex arms
      const spiralCount = pScale > 1.35 ? 2 : 1;
      for (let sp = 0; sp < spiralCount; sp++) {
        const scx = spiralCount === 1 ? width * 0.5 : width * (0.3 + sp * 0.4);
        const scy = spiralCount === 1 ? height * 0.46 : height * (0.36 + sp * 0.28);
        const maxR = (u * 0.62) / Math.pow(pScale, 0.45);

        ctx.save();
        ctx.translate(scx, scy);
        for (let arm = 0; arm < 6; arm++) {
          const baseA = (arm / 6) * Math.PI * 2;
          ctx.strokeStyle = rgbaStr(tones[arm % 3], 0.55);
          ctx.lineWidth = Math.max(3, (u * 0.045) / Math.sqrt(pScale));
          ctx.lineCap = 'round';
          ctx.beginPath();
          for (let step = 0; step <= 26; step++) {
            const t = step / 26;
            const r = t * maxR;
            const a = baseA + t * 3.8 + Math.sin(t * 9 + arm) * 0.18;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (step === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
        ctx.restore();
      }
      break;
    }

    case 'gradient': {
      // Smooth streetwear dip-dye vertical ombré fade from bottom hem upward
      const midColor = shiftColor(colorHex, { hShift: 20, sShift: 0.06, lShift: -0.06 });
      const reach = clamp(0.42 + pScale * 0.32, 0.35, 1.0);
      const startY = height * (1 - reach);
      const g = ctx.createLinearGradient(0, height, 0, startY);
      g.addColorStop(0.0, rgbaStr(colorHex, 1.0));
      g.addColorStop(0.45, rgbaStr(midColor, 0.62));
      g.addColorStop(0.82, rgbaStr(colorHex, 0.16));
      g.addColorStop(1.0, rgbaStr(colorHex, 0.0));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      break;
    }

    case 'halftone': {
      // Pop-streetwear Ben-Day halftone dots with gentle rhythmic wave sizing
      const cols = Math.max(6, Math.round((width / u) * 18 * pScale));
      const pitch = width / cols;
      const rows = Math.ceil(height / pitch) + 1;
      ctx.fillStyle = colorHex;
      for (let r = 0; r < rows; r++) {
        const offsetX = r % 2 === 0 ? 0 : pitch * 0.5;
        const py = r * pitch;
        const vNorm = py / Math.max(1, height);
        for (let c = -1; c <= cols; c++) {
          const px = c * pitch + offsetX;
          const uNorm = px / Math.max(1, width);
          const wave = 0.5 + 0.5 * Math.sin((uNorm * 2 + vNorm * 2.2) * Math.PI);
          const dotR = pitch * (0.14 + wave * 0.22);
          ctx.beginPath();
          ctx.arc(px, py, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }

    case 'grid': {
      // Technical Y2K Cyber Grid with sub-grid and intersection cross ticks
      const cols = Math.max(4, Math.round((width / u) * 9 * pScale));
      const cell = width / cols;
      const rows = Math.ceil(height / cell);
      const mainW = Math.max(1.2, cell * 0.036);
      const subW = Math.max(0.75, cell * 0.016);

      // Subtle sub-grid lines
      ctx.strokeStyle = rgbaStr(colorHex, 0.34);
      ctx.lineWidth = subW;
      ctx.beginPath();
      for (let c = 0; c < cols; c++) {
        const sx = (c + 0.5) * cell;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, height);
      }
      for (let r = 0; r < rows; r++) {
        const sy = (r + 0.5) * cell;
        ctx.moveTo(0, sy);
        ctx.lineTo(width, sy);
      }
      ctx.stroke();

      // Primary cyber grid lines
      ctx.strokeStyle = rgbaStr(colorHex, 0.88);
      ctx.lineWidth = mainW;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const gx = c * cell;
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let r = 0; r <= rows; r++) {
        const gy = r * cell;
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Bright intersection cross ticks
      const tick = cell * 0.12;
      ctx.strokeStyle = colorHex;
      ctx.lineWidth = mainW * 1.45;
      ctx.beginPath();
      for (let r = 0; r <= rows; r++) {
        const gy = r * cell;
        for (let c = 0; c <= cols; c++) {
          const gx = c * cell;
          ctx.moveTo(gx - tick, gy);
          ctx.lineTo(gx + tick, gy);
          ctx.moveTo(gx, gy - tick);
          ctx.lineTo(gx, gy + tick);
        }
      }
      ctx.stroke();
      break;
    }

    default:
      break;
  }

  // Keep LRU cache bounded so memory stays tiny
  if (_patternLayerCache.size >= 16) {
    const oldestKey = _patternLayerCache.keys().next().value;
    _patternLayerCache.delete(oldestKey);
  }
  _patternLayerCache.set(cacheKey, layer);
  return layer;
}

/**
 * Composites the selected built-in basic pattern onto a fabric canvas and blends
 * French Terry weave micro-grain back over it so it looks dyed into real cloth.
 */
function renderBasePattern(ctx, width, height, cfg, unitSize = height) {
  if (!cfg.patternId || cfg.patternId === 'none') return;
  const opacity = clamp(Number(cfg.patternOpacity ?? 0.35), 0.05, 1.0);
  const layer = getOrBuildPatternLayer(
    cfg.patternId,
    cfg.patternColor || '#ffffff',
    cfg.patternScale ?? 1.0,
    width,
    height,
    unitSize,
  );

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.drawImage(layer, 0, 0, width, height);
  ctx.restore();

  // Gently weave the cotton knit texture back through the printed base pattern
  applyScreenPrintWeaveOverlay(ctx, 0, 0, width, height, 0.15);
}

// ---------------------------------------------------------------------------
// Built-in Vector Sticker Library (12 Crisp Pure-Canvas-2D Vector Stickers)
// ---------------------------------------------------------------------------

/**
 * Renders any of the 12 built-in vector stickers centered at `(0, 0)` within a
 * square bounding box of `size x size` pixels. ZERO raw emojis.
 */
function drawVectorSticker(ctx, presetId, color = '#f8fafc', size = 96) {
  const col = rgbToHex(parseHexColor(color, '#f8fafc'));
  const lum = relativeLuminance(parseHexColor(col));
  const hi = shiftColor(col, { lShift: 0.24, sShift: 0.04 });
  const lo = shiftColor(col, { lShift: -0.24, sShift: 0.05 });
  const rim = lum > 0.34 ? 'rgba(10, 12, 20, 0.78)' : 'rgba(248, 250, 252, 0.45)';
  const r = size * 0.43; // safe inner radius with margin for strokes/rotation

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  switch (presetId) {
    case 'star': {
      // Y2K Chrome Sparkle Star + Tilted Orbit Ring
      ctx.save();
      ctx.rotate(-0.32);
      ctx.strokeStyle = rgbaStr(hi, 0.85);
      ctx.lineWidth = Math.max(1.4, size * 0.032);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.02, r * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const grad = ctx.createLinearGradient(0, -r, 0, r);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.35, col);
      grad.addColorStop(0.75, lo);
      grad.addColorStop(1, hi);
      ctx.fillStyle = grad;
      drawFourPointStar(ctx, 0, 0, r * 0.96, r * 0.31);
      ctx.fill();
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.2, size * 0.025);
      ctx.stroke();

      // Inner bright facet diamond
      ctx.fillStyle = 'rgba(255,255,255,0.86)';
      drawFourPointStar(ctx, 0, 0, r * 0.42, r * 0.14);
      ctx.fill();

      // Companion orbiting sparkle pips
      ctx.fillStyle = hi;
      drawFourPointStar(ctx, r * 0.74, -r * 0.54, r * 0.2, r * 0.07);
      ctx.fill();
      drawFourPointStar(ctx, -r * 0.76, r * 0.5, r * 0.15, r * 0.05);
      ctx.fill();
      break;
    }

    case 'lightning': {
      // Razor-sharp Streetwear Thunderbolt
      const grad = ctx.createLinearGradient(-r * 0.4, -r, r * 0.4, r);
      grad.addColorStop(0, hi);
      grad.addColorStop(0.5, col);
      grad.addColorStop(1, lo);

      ctx.beginPath();
      ctx.moveTo(r * 0.16, -r * 0.98);
      ctx.lineTo(-r * 0.56, r * 0.06);
      ctx.lineTo(-r * 0.04, r * 0.06);
      ctx.lineTo(-r * 0.24, r * 0.98);
      ctx.lineTo(r * 0.58, -r * 0.12);
      ctx.lineTo(r * 0.06, -r * 0.12);
      ctx.closePath();

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.5, size * 0.032);
      ctx.stroke();

      // Specular inner lightning ridge
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = Math.max(1, size * 0.02);
      ctx.beginPath();
      ctx.moveTo(r * 0.02, -r * 0.62);
      ctx.lineTo(-r * 0.3, -r * 0.06);
      ctx.stroke();
      break;
    }

    case 'heart': {
      // Sculpted Chrome Streetwear Heart + Gleam
      const grad = ctx.createLinearGradient(-r * 0.6, -r * 0.8, r * 0.6, r * 0.9);
      grad.addColorStop(0, hi);
      grad.addColorStop(0.45, col);
      grad.addColorStop(1, lo);

      ctx.beginPath();
      ctx.moveTo(0, r * 0.86);
      ctx.bezierCurveTo(-r * 1.15, r * 0.18, -r * 1.05, -r * 0.78, -r * 0.42, -r * 0.82);
      ctx.bezierCurveTo(-r * 0.12, -r * 0.84, 0, -r * 0.52, 0, -r * 0.42);
      ctx.bezierCurveTo(0, -r * 0.52, r * 0.12, -r * 0.84, r * 0.42, -r * 0.82);
      ctx.bezierCurveTo(r * 1.05, -r * 0.78, r * 1.15, r * 0.18, 0, r * 0.86);
      ctx.closePath();

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.5, size * 0.032);
      ctx.stroke();

      // Glossy specular highlight arc
      ctx.strokeStyle = 'rgba(255,255,255,0.76)';
      ctx.lineWidth = Math.max(1.4, size * 0.032);
      ctx.beginPath();
      ctx.arc(-r * 0.42, -r * 0.34, r * 0.24, Math.PI * 1.08, Math.PI * 1.56);
      ctx.stroke();

      // Tiny Y2K star gleam on upper right lobe
      ctx.fillStyle = '#ffffff';
      drawFourPointStar(ctx, r * 0.42, -r * 0.42, r * 0.17, r * 0.055);
      ctx.fill();
      break;
    }

    case 'flame': {
      // Dynamic Skate / Streetwear Twin-Lick Flame
      const hotMid = shiftColor(col, { hShift: 20, lShift: 0.18, sShift: 0.08 });
      const grad = ctx.createLinearGradient(0, r, 0, -r);
      grad.addColorStop(0, lo);
      grad.addColorStop(0.5, col);
      grad.addColorStop(1, hotMid);

      // Outer flame silhouette
      ctx.beginPath();
      ctx.moveTo(0, r * 0.92);
      ctx.bezierCurveTo(-r * 0.88, r * 0.88, -r * 0.92, r * 0.04, -r * 0.48, -r * 0.34);
      ctx.bezierCurveTo(-r * 0.56, -r * 0.06, -r * 0.34, -r * 0.06, -r * 0.28, -r * 0.22);
      ctx.bezierCurveTo(-r * 0.26, -r * 0.62, -r * 0.04, -r * 0.84, r * 0.06, -r * 0.98);
      ctx.bezierCurveTo(r * 0.12, -r * 0.62, r * 0.46, -r * 0.54, r * 0.48, -r * 0.18);
      ctx.bezierCurveTo(r * 0.62, -r * 0.32, r * 0.72, -r * 0.44, r * 0.7, -r * 0.56);
      ctx.bezierCurveTo(r * 0.96, -r * 0.1, r * 0.84, r * 0.88, 0, r * 0.92);
      ctx.closePath();

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.4, size * 0.028);
      ctx.stroke();

      // Inner bright core tongue
      ctx.beginPath();
      ctx.moveTo(0, r * 0.76);
      ctx.bezierCurveTo(-r * 0.44, r * 0.72, -r * 0.44, r * 0.2, -r * 0.1, -r * 0.12);
      ctx.bezierCurveTo(-r * 0.04, -r * 0.36, r * 0.1, -r * 0.46, r * 0.1, -r * 0.52);
      ctx.bezierCurveTo(r * 0.46, -r * 0.1, r * 0.46, r * 0.72, 0, r * 0.76);
      ctx.closePath();
      ctx.fillStyle = rgbaStr('#ffffff', 0.68);
      ctx.fill();
      break;
    }

    case 'crown': {
      // Sharp 5-Point Streetwear Crown with Band & Gems
      const grad = ctx.createLinearGradient(0, -r * 0.7, 0, r * 0.75);
      grad.addColorStop(0, hi);
      grad.addColorStop(0.55, col);
      grad.addColorStop(1, lo);

      ctx.beginPath();
      ctx.moveTo(-r * 0.76, r * 0.58);
      ctx.lineTo(-r * 0.92, -r * 0.34);
      ctx.lineTo(-r * 0.42, r * 0.08);
      ctx.lineTo(0, -r * 0.66);
      ctx.lineTo(r * 0.42, r * 0.08);
      ctx.lineTo(r * 0.92, -r * 0.34);
      ctx.lineTo(r * 0.76, r * 0.58);
      ctx.closePath();

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.5, size * 0.032);
      ctx.stroke();

      // Base band bar
      ctx.fillStyle = lo;
      ctx.fillRect(-r * 0.74, r * 0.42, r * 1.48, r * 0.24);
      ctx.strokeRect(-r * 0.74, r * 0.42, r * 1.48, r * 0.24);

      // Crown peak orbs
      ctx.fillStyle = hi;
      for (const [ox, oy, or] of [
        [-r * 0.92, -r * 0.42, r * 0.11],
        [0, -r * 0.76, r * 0.13],
        [r * 0.92, -r * 0.42, r * 0.11],
      ]) {
        ctx.beginPath();
        ctx.arc(ox, oy, or, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Three inlaid band diamonds
      ctx.fillStyle = '#ffffff';
      for (const dx of [-r * 0.44, 0, r * 0.44]) {
        ctx.beginPath();
        ctx.moveTo(dx, r * 0.45);
        ctx.lineTo(dx + r * 0.08, r * 0.54);
        ctx.lineTo(dx, r * 0.63);
        ctx.lineTo(dx - r * 0.08, r * 0.54);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'skull': {
      // Bold Geometric Cyber Skull
      const cutFill = lum > 0.32 ? '#0b0d14' : '#f8fafc';

      // Cranium + angular cheekbones + jaw
      ctx.beginPath();
      ctx.arc(0, -r * 0.16, r * 0.74, Math.PI * 0.95, Math.PI * 2.05);
      ctx.lineTo(r * 0.78, r * 0.14);
      ctx.lineTo(r * 0.52, r * 0.44);
      ctx.lineTo(r * 0.44, r * 0.86);
      ctx.lineTo(-r * 0.44, r * 0.86);
      ctx.lineTo(-r * 0.52, r * 0.44);
      ctx.lineTo(-r * 0.78, r * 0.14);
      ctx.closePath();

      ctx.fillStyle = col;
      ctx.fill();
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.5, size * 0.032);
      ctx.stroke();

      // Fierce angular cyber eye sockets
      ctx.fillStyle = cutFill;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * r * 0.12, -r * 0.02);
        ctx.lineTo(dir * r * 0.54, -r * 0.16);
        ctx.lineTo(dir * r * 0.48, r * 0.18);
        ctx.lineTo(dir * r * 0.16, r * 0.16);
        ctx.closePath();
        ctx.fill();
      }

      // Inverted triangle nasal cavity
      ctx.beginPath();
      ctx.moveTo(0, r * 0.16);
      ctx.lineTo(r * 0.13, r * 0.42);
      ctx.lineTo(-r * 0.13, r * 0.42);
      ctx.closePath();
      ctx.fill();

      // Vertical teeth cutouts
      ctx.strokeStyle = cutFill;
      ctx.lineWidth = Math.max(1.4, size * 0.032);
      for (const tx of [-r * 0.24, -r * 0.08, r * 0.08, r * 0.24]) {
        ctx.beginPath();
        ctx.moveTo(tx, r * 0.58);
        ctx.lineTo(tx, r * 0.86);
        ctx.stroke();
      }

      // Forehead cyber chevron detail
      ctx.strokeStyle = cutFill;
      ctx.lineWidth = Math.max(1.2, size * 0.025);
      ctx.beginPath();
      ctx.moveTo(-r * 0.22, -r * 0.54);
      ctx.lineTo(0, -r * 0.42);
      ctx.lineTo(r * 0.22, -r * 0.54);
      ctx.stroke();
      break;
    }

    case 'wings': {
      // Symmetrical Angel / Y2K Tribal Wings + Center Star Crest
      const grad = ctx.createLinearGradient(0, -r * 0.7, 0, r * 0.7);
      grad.addColorStop(0, hi);
      grad.addColorStop(0.5, col);
      grad.addColorStop(1, lo);

      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.scale(dir, 1);

        // Sweeping multi-feather wing blade
        ctx.beginPath();
        ctx.moveTo(r * 0.14, -r * 0.12);
        ctx.bezierCurveTo(r * 0.36, -r * 0.68, r * 0.76, -r * 0.84, r * 1.0, -r * 0.46);
        ctx.bezierCurveTo(r * 0.78, -r * 0.42, r * 0.62, -r * 0.26, r * 0.52, -r * 0.16);
        ctx.bezierCurveTo(r * 0.76, -r * 0.18, r * 0.92, -r * 0.04, r * 0.94, r * 0.14);
        ctx.bezierCurveTo(r * 0.72, r * 0.08, r * 0.56, r * 0.12, r * 0.44, r * 0.18);
        ctx.bezierCurveTo(r * 0.64, r * 0.26, r * 0.74, r * 0.44, r * 0.68, r * 0.62);
        ctx.bezierCurveTo(r * 0.48, r * 0.46, r * 0.34, r * 0.38, r * 0.14, r * 0.24);
        ctx.closePath();

        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = rim;
        ctx.lineWidth = Math.max(1.3, size * 0.026);
        ctx.stroke();

        // Feather highlight stroke
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = Math.max(1, size * 0.018);
        ctx.beginPath();
        ctx.moveTo(r * 0.24, -r * 0.14);
        ctx.quadraticCurveTo(r * 0.56, -r * 0.52, r * 0.88, -r * 0.42);
        ctx.stroke();

        ctx.restore();
      }

      // Center diamond crest
      ctx.fillStyle = hi;
      drawFourPointStar(ctx, 0, r * 0.02, r * 0.26, r * 0.09);
      ctx.fill();
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.2, size * 0.022);
      ctx.stroke();
      break;
    }

    case 'smiley': {
      // Underground Acid-House Streetwear Smiley Badge (pure vector paths)
      const ink = lum > 0.34 ? '#0a0c14' : '#f8fafc';

      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.8, size * 0.042);
      ctx.stroke();

      // Edgy street X-eyes
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(2, size * 0.052);
      for (const ex of [-r * 0.34, r * 0.34]) {
        const ey = -r * 0.22;
        const d = r * 0.17;
        ctx.beginPath();
        ctx.moveTo(ex - d, ey - d);
        ctx.lineTo(ex + d, ey + d);
        ctx.moveTo(ex + d, ey - d);
        ctx.lineTo(ex - d, ey + d);
        ctx.stroke();
      }

      // Wide cheeky acid grin with dimple creases
      ctx.lineWidth = Math.max(2, size * 0.052);
      ctx.beginPath();
      ctx.arc(0, r * 0.04, r * 0.52, Math.PI * 0.14, Math.PI * 0.86);
      ctx.stroke();

      // End dimple ticks
      ctx.lineWidth = Math.max(1.5, size * 0.036);
      ctx.beginPath();
      ctx.moveTo(-r * 0.55, r * 0.16);
      ctx.lineTo(-r * 0.4, r * 0.3);
      ctx.moveTo(r * 0.55, r * 0.16);
      ctx.lineTo(r * 0.4, r * 0.3);
      ctx.stroke();
      break;
    }

    case 'cat': {
      // Sleek Geometric Cyber-Mecha Cat Emblem
      const cutFill = lum > 0.34 ? '#0a0d16' : '#f8fafc';

      // Pointed angular cat silhouette
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, -r * 0.88); // Left ear tip
      ctx.lineTo(-r * 0.24, -r * 0.42);
      ctx.lineTo(r * 0.24, -r * 0.42);
      ctx.lineTo(r * 0.72, -r * 0.88); // Right ear tip
      ctx.lineTo(r * 0.84, r * 0.06);
      ctx.lineTo(r * 0.54, r * 0.62);
      ctx.lineTo(0, r * 0.84);
      ctx.lineTo(-r * 0.54, r * 0.62);
      ctx.lineTo(-r * 0.84, r * 0.06);
      ctx.closePath();

      ctx.fillStyle = col;
      ctx.fill();
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.5, size * 0.032);
      ctx.stroke();

      // Inner ear triangles
      ctx.fillStyle = cutFill;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * r * 0.62, -r * 0.64);
        ctx.lineTo(dir * r * 0.36, -r * 0.34);
        ctx.lineTo(dir * r * 0.66, -r * 0.22);
        ctx.closePath();
        ctx.fill();

        // Fierce slanted cyber cat eyes
        ctx.beginPath();
        ctx.moveTo(dir * r * 0.16, r * 0.08);
        ctx.lineTo(dir * r * 0.56, -r * 0.08);
        ctx.lineTo(dir * r * 0.48, r * 0.22);
        ctx.lineTo(dir * r * 0.2, r * 0.22);
        ctx.closePath();
        ctx.fill();

        // Bright vertical pupil slit
        ctx.fillStyle = hi;
        ctx.fillRect(dir * r * 0.35 - r * 0.03, -r * 0.01, r * 0.06, r * 0.2);
        ctx.fillStyle = cutFill;

        // Twin sleek cyber whiskers
        ctx.strokeStyle = cutFill;
        ctx.lineWidth = Math.max(1.2, size * 0.025);
        ctx.beginPath();
        ctx.moveTo(dir * r * 0.46, r * 0.34);
        ctx.lineTo(dir * r * 0.94, r * 0.24);
        ctx.moveTo(dir * r * 0.42, r * 0.48);
        ctx.lineTo(dir * r * 0.88, r * 0.52);
        ctx.stroke();
      }

      // Minimalist nose diamond + mouth chevron
      ctx.fillStyle = cutFill;
      ctx.beginPath();
      ctx.moveTo(0, r * 0.34);
      ctx.lineTo(r * 0.11, r * 0.44);
      ctx.lineTo(0, r * 0.54);
      ctx.lineTo(-r * 0.11, r * 0.44);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'barcode': {
      // Streetwear Spec Tag Barcode Patch
      const bw = r * 1.9;
      const bh = r * 1.24;
      const bx = -bw * 0.5;
      const by = -bh * 0.5;

      // Crisp border frame
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(1.4, size * 0.028);
      ctx.strokeRect(bx, by, bw, bh);

      // Deterministic streetwear barcode bars
      drawBarcode(ctx, bx + bw * 0.07, by + bh * 0.12, bw * 0.86, bh * 0.58, 90421, col);

      // Micro spec serial code
      ctx.fillStyle = col;
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${Math.max(6, Math.round(bh * 0.2))}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'R15 // 480-UGC', 0, by + bh * 0.84, bh * 0.04, 'center', bw * 0.86);
      break;
    }

    case 'crosshair': {
      // Tactical HUD Target Reticle
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(1.6, size * 0.036);

      // Outer segmented arcs
      for (let i = 0; i < 4; i++) {
        const a0 = i * (Math.PI / 2) + 0.24;
        const a1 = (i + 1) * (Math.PI / 2) - 0.24;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.84, a0, a1);
        ctx.stroke();
      }

      // Inner crisp circle
      ctx.lineWidth = Math.max(1.2, size * 0.024);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.44, 0, Math.PI * 2);
      ctx.stroke();

      // 4 bold directional crosshair blades
      ctx.lineWidth = Math.max(1.6, size * 0.038);
      ctx.beginPath();
      ctx.moveTo(-r * 0.98, 0);
      ctx.lineTo(-r * 0.28, 0);
      ctx.moveTo(r * 0.28, 0);
      ctx.lineTo(r * 0.98, 0);
      ctx.moveTo(0, -r * 0.98);
      ctx.lineTo(0, -r * 0.28);
      ctx.moveTo(0, r * 0.28);
      ctx.lineTo(0, r * 0.98);
      ctx.stroke();

      // Center precision pip
      ctx.fillStyle = hi;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.11, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'kanji-stamp': {
      // Japanese Streetwear Hanko Square Stamp (東京 // 極)
      const sBox = r * 1.72;
      const half = sBox * 0.5;

      // Solid bold outer stamp block with crisp recessed inner frame
      ctx.fillStyle = col;
      ctx.fillRect(-half, -half, sBox, sBox);

      const inset = sBox * 0.09;
      ctx.strokeStyle = lum > 0.34 ? '#0a0d14' : '#f8fafc';
      ctx.lineWidth = Math.max(1.4, size * 0.03);
      ctx.strokeRect(-half + inset, -half + inset, sBox - inset * 2, sBox - inset * 2);

      // Bold authentic kanji stamp glyph + corner bar
      const textCol = lum > 0.58 ? '#0a0d14' : '#ffffff';
      ctx.fillStyle = textCol;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${Math.max(10, Math.round(sBox * 0.44))}px ${FONT_JP}`;
      ctx.fillText('東京', 0, -sBox * 0.1);

      ctx.fillRect(-sBox * 0.32, sBox * 0.16, sBox * 0.64, Math.max(1.2, sBox * 0.04));

      ctx.font = `800 ${Math.max(6, Math.round(sBox * 0.16))}px ${FONT_MONO}`;
      drawTrackedText(ctx, 'NO.26', 0, sBox * 0.3, sBox * 0.03, 'center', sBox * 0.68);
      break;
    }

    default: {
      // Fallback: crisp star if unknown presetId
      ctx.fillStyle = col;
      drawFourPointStar(ctx, 0, 0, r * 0.9, r * 0.3);
      ctx.fill();
      break;
    }
  }

  ctx.restore();
}

/**
 * Generates a crisp 96x96 transparent PNG dataURL preview of a built-in vector
 * sticker for the Studio UI picker grid (cached per presetId + color).
 */
export function getStickerPreviewDataURL(presetId, color = '#f8fafc') {
  const key = `${presetId || 'star'}|${color || '#f8fafc'}`;
  if (_stickerPreviewCache.has(key)) {
    return _stickerPreviewCache.get(key);
  }
  const size = 96;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size * 0.5, size * 0.5);
  drawVectorSticker(ctx, presetId, color, size);
  ctx.restore();

  const url = canvas.toDataURL('image/png');
  if (_stickerPreviewCache.size >= 64) {
    const oldestKey = _stickerPreviewCache.keys().next().value;
    _stickerPreviewCache.delete(oldestKey);
  }
  _stickerPreviewCache.set(key, url);
  return url;
}

/**
 * Renders a single text sticker centered at `(0, 0)` with crisp protective contrast stroke.
 */
function drawTextSticker(ctx, sticker, stickerSize, maxCanvasWidth) {
  const rawText = String(sticker.text ?? '').trim();
  if (!rawText) return;

  const col = rgbToHex(parseHexColor(sticker.color, '#f8fafc'));
  const lum = relativeLuminance(parseHexColor(col));
  const strokeCol = lum > 0.3 ? 'rgba(8, 10, 18, 0.62)' : 'rgba(248, 250, 252, 0.35)';

  const style = sticker.fontStyle || 'street';
  const lines = rawText.split(/\r?\n/).slice(0, 4);
  const fontPx = Math.max(8, Math.round(stickerSize * 0.28));

  let fontFamily = FONT_DISPLAY;
  let weight = 900;
  let tracking = fontPx * 0.08;
  if (style === 'mono') {
    fontFamily = FONT_MONO;
    weight = 800;
    tracking = fontPx * 0.1;
  } else if (style === 'serif' || style === 'classic') {
    fontFamily = FONT_SERIF;
    weight = 800;
    tracking = fontPx * 0.05;
  }

  ctx.save();
  ctx.font = `${weight} ${fontPx}px ${fontFamily}`;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const lineHeight = fontPx * 1.18;
  const totalH = lineHeight * lines.length;
  const maxLineW = Math.max(stickerSize * 2.4, maxCanvasWidth * 0.9);

  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    if (!line) continue;
    const ly = (li + 0.5) * lineHeight - totalH * 0.5;
    const chars = Array.from(line);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const glyphSum = widths.reduce((a, b) => a + b, 0);
    const gaps = Math.max(0, chars.length - 1);

    let effTrack = tracking;
    let totalW = glyphSum + effTrack * gaps;
    let fit = 1;
    if (totalW > maxLineW) {
      if (gaps > 0) {
        effTrack = clamp((maxLineW - glyphSum) / gaps, tracking * 0.2, tracking);
        totalW = glyphSum + effTrack * gaps;
      }
      if (totalW > maxLineW) {
        fit = maxLineW / totalW;
      }
    }

    ctx.save();
    ctx.translate(0, ly);
    if (fit < 1) ctx.scale(fit, fit);

    let cursor = -totalW * 0.5;
    ctx.textAlign = 'left';
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(1.6, fontPx * 0.085);
    ctx.fillStyle = col;

    for (let i = 0; i < chars.length; i++) {
      ctx.strokeText(chars[i], cursor, 0);
      ctx.fillText(chars[i], cursor, 0);
      cursor += widths[i] + effTrack;
    }
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Renders all stickers belonging to a specific zone (`front`, `back`, `leftSleeve`, `rightSleeve`)
 * in exact array layer order at canvas coordinates `(sticker.x * width, sticker.y * height)`.
 * When `wrapHorizontal` is true (cylindrical sleeves), wraps near-seam stickers smoothly across x=0/width.
 */
function renderZoneStickers(ctx, stickers, zone, width, height, { wrapHorizontal = false, sizeRef = Math.min(width, height) } = {}) {
  if (!Array.isArray(stickers) || stickers.length === 0) return false;

  let drewAny = false;
  for (const sticker of stickers) {
    if (!sticker || sticker.zone !== zone) continue;

    const nx = Number.isFinite(Number(sticker.x)) ? Number(sticker.x) : 0.5;
    const ny = Number.isFinite(Number(sticker.y)) ? Number(sticker.y) : 0.5;
    const scaleFrac = clamp(Number(sticker.scale) || 0.24, 0.05, 1.2);
    const rotRad = ((Number(sticker.rotation) || 0) * Math.PI) / 180;
    const opacity = clamp(Number(sticker.opacity ?? 1), 0.05, 1.0);
    const stickerSize = sizeRef * scaleFrac;

    const px = nx * width;
    const py = ny * height;

    const offsets = [0];
    if (wrapHorizontal) {
      if (px - stickerSize * 0.75 < 0) offsets.push(width);
      if (px + stickerSize * 0.75 > width) offsets.push(-width);
    }

    for (const ox of offsets) {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(px + ox, py);
      ctx.rotate(rotRad);

      if (sticker.type === 'text') {
        drawTextSticker(ctx, sticker, stickerSize, width);
        drewAny = true;
      } else if (sticker.type === 'image') {
        if (isDrawableImage(sticker.image)) {
          const img = sticker.image;
          const iw = img.naturalWidth || img.width;
          const ih = img.naturalHeight || img.height;
          const aspect = iw / ih;
          let dw = stickerSize;
          let dh = stickerSize;
          if (aspect > 1) dh = stickerSize / aspect;
          else dw = stickerSize * aspect;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, -dw * 0.5, -dh * 0.5, dw, dh);
          drewAny = true;
        }
      } else {
        drawVectorSticker(ctx, sticker.presetId || 'star', sticker.color || '#f8fafc', stickerSize);
        drewAny = true;
      }

      ctx.restore();
    }
  }

  return drewAny;
}

// ---------------------------------------------------------------------------
// Rib Knit, Lining, Bump, and Roughness Canvas Builders
// ---------------------------------------------------------------------------

function buildRibCanvas(ribColor, size = 512) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rgb = parseHexColor(ribColor);
  const lum = relativeLuminance(rgb);

  // Base ribbed knit color
  paintFleeceBase(ctx, size, size, ribColor, { seamShading: false, weaveStrength: 0.7 });

  // Crisp 2x2 vertical elastic knit ribbing columns
  const ribPitch = 16; // 32 ribs across 512px
  for (let x = 0; x < size; x += ribPitch) {
    const grad = ctx.createLinearGradient(x, 0, x + ribPitch, 0);
    const hi = lum < 0.2 ? 0.14 : 0.11;
    const lo = lum < 0.2 ? 0.34 : 0.24;

    grad.addColorStop(0.0, `rgba(0, 0, 0, ${lo})`);
    grad.addColorStop(0.24, `rgba(255, 255, 255, ${hi})`);
    grad.addColorStop(0.52, `rgba(255, 255, 255, ${hi * 0.45})`);
    grad.addColorStop(0.76, `rgba(0, 0, 0, ${lo * 0.72})`);
    grad.addColorStop(1.0, `rgba(0, 0, 0, ${lo})`);

    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, ribPitch, size);
  }

  // Fine horizontal purl-stitch bars inside the knit ribs
  ctx.fillStyle = lum < 0.2 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.055)';
  for (let y = 0; y < size; y += 6) {
    ctx.fillRect(0, y, size, 1.5);
  }

  return canvas;
}

function buildLiningCanvas(liningColor, size = 512) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const { liningTile } = getFabricTiles();
  const rgb = parseHexColor(liningColor);
  const lum = relativeLuminance(rgb);

  // Soft cotton base first
  paintFleeceBase(ctx, size, size, liningColor, { seamShading: false, weaveStrength: 0.45 });

  // Layer waffle / loopback French terry interior texture on top
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = lum < 0.22 ? 0.38 : 0.3;
  ctx.fillStyle = ctx.createPattern(liningTile, 'repeat');
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  return canvas;
}

function buildBumpCanvas(size = 512) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const { bumpTileCanvas } = getFabricTiles();
  ctx.fillStyle = ctx.createPattern(bumpTileCanvas, 'repeat');
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function buildRoughnessCanvas(fabricRoughness = 0.84, size = 512) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const { bumpTileCanvas } = getFabricTiles();

  // Calibrate base greyscale so Three.js `material.roughness * roughnessMap` stays
  // faithfully matte cotton (never plastic-glossy) while still reacting to fabricRoughness.
  const clampedR = clamp(Number(fabricRoughness) || 0.84, 0.2, 1.0);
  const baseFactor = clamp(0.84 + (clampedR - 0.84) * 0.35, 0.62, 0.98);
  const baseByte = Math.round(baseFactor * 255);

  ctx.fillStyle = `rgb(${baseByte}, ${baseByte}, ${baseByte})`;
  ctx.fillRect(0, 0, size, size);

  // Modulate slightly by inverted knit height: yarn crests slightly smoother, valleys rougher
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = ctx.createPattern(bumpTileCanvas, 'repeat');
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  return canvas;
}

// ---------------------------------------------------------------------------
// Public API: createFabricTextures(THREE, options)
// ---------------------------------------------------------------------------

export function createFabricTextures(THREE, options = {}) {
  const cfg = { ...DEFAULT_OPTIONS, ...options };
  const palette = buildGraphicPalette(cfg.graphicColor, cfg.bodyColor);
  const sleevePalette = buildGraphicPalette(cfg.graphicColor, cfg.sleeveColor);
  const stickers = Array.isArray(cfg.stickers) ? cfg.stickers : [];

  // 1. Front Panel (1024 x 1024)
  const frontCanvas = createCanvas(1024, 1024);
  const fCtx = frontCanvas.getContext('2d');
  paintFleeceBase(fCtx, 1024, 1024, cfg.bodyColor, { seamShading: true, weaveStrength: 1.0 });
  renderBasePattern(fCtx, 1024, 1024, cfg, 1024);

  // Chest safe zone positioned cleanly above kangaroo pocket and below collar
  const frontBox = { x: 122, y: 155, w: 780, h: 520 };
  if (isDrawableImage(cfg.customImage)) {
    if (cfg.graphicId && cfg.graphicId !== 'none') {
      fCtx.save();
      fCtx.globalAlpha = 0.28;
      renderFrontGraphic(fCtx, cfg.graphicId, palette, frontBox);
      fCtx.restore();
    }
    renderCustomImage(fCtx, cfg.customImage, cfg, frontBox);
    applyScreenPrintWeaveOverlay(fCtx, 0, 0, 1024, 1024, 0.08);
  } else if (cfg.graphicId && cfg.graphicId !== 'none') {
    renderFrontGraphic(fCtx, cfg.graphicId, palette, frontBox);
    applyScreenPrintWeaveOverlay(fCtx, frontBox.x, frontBox.y, frontBox.w, frontBox.h, 0.12);
  }

  if (renderZoneStickers(fCtx, stickers, 'front', 1024, 1024)) {
    applyScreenPrintWeaveOverlay(fCtx, 0, 0, 1024, 1024, 0.065);
  }

  // 2. Back Panel (1024 x 1024)
  const backCanvas = createCanvas(1024, 1024);
  const bCtx = backCanvas.getContext('2d');
  paintFleeceBase(bCtx, 1024, 1024, cfg.bodyColor, { seamShading: true, weaveStrength: 1.0 });
  renderBasePattern(bCtx, 1024, 1024, cfg, 1024);

  // Oversized back graphic sits below the draped hood collar (21%..89% height)
  const backBox = { x: 112, y: 215, w: 800, h: 700 };
  if (cfg.graphicId && cfg.graphicId !== 'none') {
    renderBackGraphic(bCtx, cfg.graphicId, palette, backBox);
    applyScreenPrintWeaveOverlay(bCtx, backBox.x, backBox.y, backBox.w, backBox.h, 0.13);
  }

  if (renderZoneStickers(bCtx, stickers, 'back', 1024, 1024)) {
    applyScreenPrintWeaveOverlay(bCtx, 0, 0, 1024, 1024, 0.065);
  }

  // 3. Independent Left & Right Sleeve Panels (512 x 512 each)
  const buildSleeveCanvas = (zone) => {
    const canvas = createCanvas(512, 512);
    const sCtx = canvas.getContext('2d');
    paintFleeceBase(sCtx, 512, 512, cfg.sleeveColor, { seamShading: false, weaveStrength: 0.95 });
    renderBasePattern(sCtx, 512, 512, cfg, 512);
    renderSleeveAccent(sCtx, cfg.graphicId, sleevePalette, 512, 512);
    if (cfg.graphicId && cfg.graphicId !== 'none') {
      applyScreenPrintWeaveOverlay(sCtx, 0, 0, 512, 512, 0.1);
    }
    if (renderZoneStickers(sCtx, stickers, zone, 512, 512, { wrapHorizontal: true })) {
      applyScreenPrintWeaveOverlay(sCtx, 0, 0, 512, 512, 0.065);
    }
    return canvas;
  };

  const leftSleeveCanvas = buildSleeveCanvas('leftSleeve');
  const rightSleeveCanvas = buildSleeveCanvas('rightSleeve');

  // 4. Ribbed Knit Cuffs & Waist Hem (512 x 512)
  const ribCanvas = buildRibCanvas(cfg.ribColor, 512);

  // 5. Hood Interior Lining (512 x 512)
  const liningCanvas = buildLiningCanvas(cfg.liningColor, 512);

  // 6. PBR Bump & Roughness Maps (512 x 512)
  const bumpCanvas = buildBumpCanvas(512);
  const roughnessCanvas = buildRoughnessCanvas(cfg.fabricRoughness, 512);

  // Build Three.js CanvasTextures with proper colorSpace, wrapping, and anisotropy
  const makeColorTex = (canvas, { wrapS = THREE.ClampToEdgeWrapping, wrapT = THREE.ClampToEdgeWrapping } = {}) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.wrapS = wrapS;
    tex.wrapT = wrapT;
    tex.needsUpdate = true;
    return tex;
  };

  const makeDataTex = (canvas) => {
    const tex = new THREE.CanvasTexture(canvas);
    if ('NoColorSpace' in THREE) {
      tex.colorSpace = THREE.NoColorSpace;
    }
    tex.anisotropy = 8;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  };

  const frontMap = makeColorTex(frontCanvas);
  const backMap = makeColorTex(backCanvas);
  const leftSleeveMap = makeColorTex(leftSleeveCanvas, {
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
  });
  const rightSleeveMap = makeColorTex(rightSleeveCanvas, {
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
  });
  const ribMap = makeColorTex(ribCanvas, {
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
  });
  const liningMap = makeColorTex(liningCanvas, {
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
  });
  const bumpMap = makeDataTex(bumpCanvas);
  const roughnessMap = makeDataTex(roughnessCanvas);

  return {
    frontMap,
    backMap,
    leftSleeveMap,
    rightSleeveMap,
    sleeveMap: leftSleeveMap,
    ribMap,
    liningMap,
    bumpMap,
    roughnessMap,
    dispose() {
      frontMap.dispose();
      backMap.dispose();
      leftSleeveMap.dispose();
      rightSleeveMap.dispose();
      ribMap.dispose();
      liningMap.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

// ---------------------------------------------------------------------------
// Public API: exportClassicRobloxTemplate(options)
// Official 585 x 559 px Roblox Classic Shirt Template PNG Generator
// ---------------------------------------------------------------------------

/**
 * Helper to draw a textured rectangle clipped strictly to a Roblox UV island.
 */
function fillUVIsland(ctx, rect, color, { weaveStrength = 0.85, topShadow = 0, bottomShadow = 0, patternCfg = null, patternUnitSize = 128 } = {}) {
  const { x, y, w, h } = rect;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.translate(x, y);
  paintFleeceBase(ctx, w, h, color, { seamShading: false, weaveStrength });
  if (patternCfg) {
    renderBasePattern(ctx, w, h, patternCfg, patternUnitSize);
  }

  if (topShadow > 0) {
    const g = ctx.createLinearGradient(0, 0, 0, h * 0.25);
    g.addColorStop(0, `rgba(0,0,0,${topShadow})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h * 0.25);
  }
  if (bottomShadow > 0) {
    const g = ctx.createLinearGradient(0, h * 0.78, 0, h);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, `rgba(0,0,0,${bottomShadow})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, h * 0.78, w, h * 0.22);
  }

  ctx.restore();
}

/**
 * Draws a ribbed hem/cuff band inside a target UV region.
 */
function drawRibBand(ctx, x, y, w, h, ribColor) {
  const rgb = parseHexColor(ribColor);
  const lum = relativeLuminance(rgb);

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = rgbToHex(rgb);
  ctx.fillRect(x, y, w, h);

  // Fine vertical 2x2 rib stripes scaled to 585x559 pixel density
  for (let rx = x; rx < x + w; rx += 4) {
    ctx.fillStyle = lum < 0.22 ? 'rgba(255,255,255,0.11)' : 'rgba(255,255,255,0.14)';
    ctx.fillRect(rx, y, 2, h);
    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    ctx.fillRect(rx + 2, y, 2, h);
  }

  // Seam topstitch line where rib joins fleece body
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(x, y, w, 1.5);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(x, y + 1.5, w, 1);

  ctx.restore();
}

/**
 * Draws a crisp metallic center-front zipper placket, staggered teeth track,
 * slider housing, hanging pull tab, and bottom stopper for zip jackets & cloaks.
 * When `trimColor` is provided (long cloaks), flanks the zipper with a sleek
 * contrasting vertical placket trim.
 */
function drawClassicFrontZipper(ctx, cx, startY, endY, { pullY = startY + 11, trimColor = null } = {}) {
  ctx.save();

  if (trimColor) {
    // Sleek full-length contrasting vertical placket trim (long cloak style)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.fillRect(cx - 8.5, startY, 17, endY - startY);

    ctx.fillStyle = trimColor;
    ctx.fillRect(cx - 7.2, startY, 14.4, endY - startY);

    // Subtle highlight sheen & stitched outer edges along contrasting trim
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(cx - 6.8, startY, 1.2, endY - startY);
    ctx.fillRect(cx + 5.6, startY, 1.2, endY - startY);

    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(cx - 7.3, startY);
    ctx.lineTo(cx - 7.3, endY);
    ctx.moveTo(cx + 7.3, startY);
    ctx.lineTo(cx + 7.3, endY);
    ctx.stroke();
  } else {
    // Recessed placket shadow & twin topstitching lines on either side
    ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
    ctx.fillRect(cx - 5.5, startY, 11, endY - startY);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 0.85;
    ctx.setLineDash([2.2, 1.8]);
    ctx.beginPath();
    ctx.moveTo(cx - 6.5, startY + 2);
    ctx.lineTo(cx - 6.5, endY - 1);
    ctx.moveTo(cx + 6.5, startY + 2);
    ctx.lineTo(cx + 6.5, endY - 1);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Dark woven zipper tape
  ctx.fillStyle = '#0d1018';
  ctx.fillRect(cx - 3.2, startY, 6.4, endY - startY);

  // Staggered metallic YKK-style teeth down the full front track
  for (let ty = startY + 1; ty < endY - 4; ty += 2.4) {
    // Left tooth
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(cx - 2.3, ty, 2.0, 1.3);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(cx - 2.3, ty, 1.0, 0.6);
    // Right staggered tooth
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(cx + 0.3, ty + 1.1, 2.0, 1.3);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(cx + 0.5, ty + 1.1, 1.0, 0.6);
  }

  // Bottom metallic stopper box anchored at waist hem
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(cx - 3.2, endY - 4.5, 6.4, 3.8);
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(cx - 2.4, endY - 4.0, 4.8, 1.2);

  // Zipper slider housing + hanging metallic pull tab
  const sy = clamp(pullY, startY + 3, endY - 22);
  // Drop shadow behind slider & tab
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(cx - 2.6, sy + 1, 6.2, 6.6);
  ctx.fillRect(cx - 1.4, sy + 7.2, 3.8, 9.6);

  // Slider housing
  const sliderGrad = ctx.createLinearGradient(cx - 3, sy, cx + 3, sy + 6);
  sliderGrad.addColorStop(0, '#f8fafc');
  sliderGrad.addColorStop(0.5, '#cbd5e1');
  sliderGrad.addColorStop(1, '#475569');
  ctx.fillStyle = sliderGrad;
  ctx.fillRect(cx - 3.0, sy, 6.0, 6.2);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 0.7;
  ctx.strokeRect(cx - 3.0, sy, 6.0, 6.2);

  // Hanging pull tab with small cutout slot
  const tabGrad = ctx.createLinearGradient(cx - 2, sy + 6, cx + 2, sy + 16);
  tabGrad.addColorStop(0, '#f1f5f9');
  tabGrad.addColorStop(0.6, '#94a3b8');
  tabGrad.addColorStop(1, '#64748b');
  ctx.fillStyle = tabGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 1.6, sy + 6.2);
  ctx.lineTo(cx + 1.6, sy + 6.2);
  ctx.lineTo(cx + 2.1, sy + 15.6);
  ctx.lineTo(cx - 2.1, sy + 15.6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(cx - 0.7, sy + 11.4, 1.4, 2.4);

  ctx.restore();
}

/**
 * Draws a ribbed collar arc on the neckline (crewneck or stand bomber collar).
 */
function drawClassicRibbedCollarBand(ctx, cx, y, ribColor, { isStand = false, isBack = false, splitCenter = false } = {}) {
  const rgb = parseHexColor(ribColor);
  const lum = relativeLuminance(rgb);
  const rx = isStand ? 29 : 28;
  const ry = isBack ? (isStand ? 10.5 : 7.5) : isStand ? 14.5 : 14;
  const bandThick = isStand ? 8.5 : 6.2;

  ctx.save();

  // Outer ribbed band arc
  ctx.strokeStyle = rgbToHex(rgb);
  ctx.lineWidth = bandThick;
  ctx.lineCap = 'butt';
  ctx.beginPath();
  ctx.ellipse(cx, y + (isStand ? 2 : 1), rx, ry, 0, 0.04 * Math.PI, 0.96 * Math.PI);
  ctx.stroke();

  // Fine radial knit rib ridges along collar arc
  ctx.strokeStyle = lum < 0.22 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1;
  const steps = 16;
  for (let i = 1; i < steps; i++) {
    const a = (0.06 + (i / steps) * 0.88) * Math.PI;
    const x0 = cx + Math.cos(a) * (rx - bandThick * 0.45);
    const y0 = y + (isStand ? 2 : 1) + Math.sin(a) * (ry - bandThick * 0.45);
    const x1 = cx + Math.cos(a) * (rx + bandThick * 0.45);
    const y1 = y + (isStand ? 2 : 1) + Math.sin(a) * (ry + bandThick * 0.45);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }

  // Stand bomber collar crisp top rim highlight + subtle inner shadow
  if (isStand) {
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(cx, y + 2, rx - bandThick * 0.46, ry - bandThick * 0.46, 0, 0.08 * Math.PI, 0.92 * Math.PI);
    ctx.stroke();
  }

  // Lower seam shadow & subtle double-needle stitch under collar band
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(cx, y + (isStand ? 2.5 : 1.5), rx + bandThick * 0.5, ry + bandThick * 0.5, 0, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 0.8;
  ctx.setLineDash([2.2, 1.8]);
  ctx.beginPath();
  ctx.ellipse(cx, y + (isStand ? 4.2 : 3.2), rx + bandThick * 0.55, ry + bandThick * 0.55, 0, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();
  ctx.setLineDash([]);

  // Center split seam where front jacket zipper meets the stand bomber collar
  if (splitCenter) {
    ctx.fillStyle = '#0d1018';
    ctx.fillRect(cx - 2.6, y + 4, 5.2, ry + bandThick * 0.55);
  }

  ctx.restore();
}

/**
 * Draws a tall anime high-collar band with contrasting inner lining trim
 * for the hoodless High-Collar Long Cloak (`garmentType === 'cloak'`).
 */
function drawClassicHighCollarBand(ctx, cx, y, bodyColor, liningColor, { isBack = false } = {}) {
  const rx = 31;
  const ry = isBack ? 13 : 16.5;
  const bandThick = isBack ? 10.5 : 11.5;

  ctx.save();

  // Outer structured high collar shell in bodyColor
  ctx.strokeStyle = bodyColor;
  ctx.lineWidth = bandThick;
  ctx.lineCap = 'butt';
  ctx.beginPath();
  ctx.ellipse(cx, y + 2, rx, ry, 0, 0.03 * Math.PI, 0.97 * Math.PI);
  ctx.stroke();

  // Contrasting inner lining trim along upper collar lip
  ctx.strokeStyle = liningColor;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.ellipse(cx, y + 2, rx - bandThick * 0.36, ry - bandThick * 0.36, 0, 0.05 * Math.PI, 0.95 * Math.PI);
  ctx.stroke();

  // Tailored structured vertical collar crease seams
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.lineWidth = 1;
  for (const frac of [0.22, 0.5, 0.78]) {
    if (!isBack && frac === 0.5) continue;
    const a = frac * Math.PI;
    const x0 = cx + Math.cos(a) * (rx - bandThick * 0.48);
    const y0 = y + 2 + Math.sin(a) * (ry - bandThick * 0.48);
    const x1 = cx + Math.cos(a) * (rx + bandThick * 0.48);
    const y1 = y + 2 + Math.sin(a) * (ry + bandThick * 0.48);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }

  // Lower seam shadow & crisp stitched collar base line
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.44)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(cx, y + 2.5, rx + bandThick * 0.5, ry + bandThick * 0.5, 0, 0.06 * Math.PI, 0.94 * Math.PI);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 0.85;
  ctx.setLineDash([2.4, 1.8]);
  ctx.beginPath();
  ctx.ellipse(cx, y + 4.3, rx + bandThick * 0.56, ry + bandThick * 0.56, 0, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.stroke();
  ctx.setLineDash([]);

  // Front V-notch split cleanly meeting the full-length contrasting zipper trim
  if (!isBack) {
    ctx.fillStyle = liningColor;
    ctx.beginPath();
    ctx.moveTo(cx - 8.5, y + 3);
    ctx.lineTo(cx + 8.5, y + 3);
    ctx.lineTo(cx + 7.2, y + ry + bandThick * 0.55);
    ctx.lineTo(cx - 7.2, y + ry + bandThick * 0.55);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draws a sleek open folded cloak hem with contrasting inner lining rim (no ribbing).
 */
function drawClassicCloakOpenHem(ctx, x, y, w, liningColor) {
  ctx.save();
  // Soft folded hem shadow gradient
  const grad = ctx.createLinearGradient(x, y - 9, x, y);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  grad.addColorStop(0.7, 'rgba(0, 0, 0, 0.24)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.42)');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y - 9, w, 9);

  // Subtle double-needle tailored cloak hem stitch
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 0.85;
  ctx.setLineDash([2.4, 1.8]);
  ctx.beginPath();
  ctx.moveTo(x, y - 5.5);
  ctx.lineTo(x + w, y - 5.5);
  ctx.stroke();
  ctx.setLineDash([]);

  // Crisp contrasting inner lining rim visible along the open cloak edge
  ctx.fillStyle = liningColor;
  ctx.fillRect(x, y - 2.6, w, 2.6);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.fillRect(x, y - 3.3, w, 0.8);
  ctx.restore();
}

export function exportClassicRobloxTemplate(options = {}) {
  const cfg = { ...DEFAULT_OPTIONS, ...options };
  const VALID_GARMENTS = new Set(['hoodie', 'crewneck', 'jacket-hood', 'jacket', 'cloak-hood', 'cloak']);
  const garmentType = VALID_GARMENTS.has(cfg.garmentType) ? cfg.garmentType : 'hoodie';
  const isCloak = garmentType === 'cloak-hood' || garmentType === 'cloak';
  const hasHood = garmentType === 'hoodie' || garmentType === 'jacket-hood' || garmentType === 'cloak-hood';
  const hasZipper = garmentType === 'jacket-hood' || garmentType === 'jacket' || isCloak;
  const hasDrawstrings = garmentType === 'hoodie' || garmentType === 'jacket-hood';
  const hasSplitPockets = garmentType === 'jacket-hood' || garmentType === 'jacket';

  const palette = buildGraphicPalette(cfg.graphicColor, cfg.bodyColor);
  const sleevePalette = buildGraphicPalette(cfg.graphicColor, cfg.sleeveColor);

  const W = 585;
  const H = 559;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);

  // Exact Official Roblox Classic Shirt UV Coordinates (585 x 559)
  const TORSO = {
    up: { x: 231, y: 8, w: 128, h: 64 },
    right: { x: 165, y: 74, w: 64, h: 128 },
    front: { x: 231, y: 74, w: 128, h: 128 },
    left: { x: 361, y: 74, w: 64, h: 128 },
    back: { x: 427, y: 74, w: 128, h: 128 },
    down: { x: 231, y: 204, w: 128, h: 64 },
  };

  const RIGHT_ARM = {
    up: { x: 217, y: 289, w: 64, h: 64 },
    left: { x: 19, y: 355, w: 64, h: 128 }, // inner
    back: { x: 85, y: 355, w: 64, h: 128 },
    right: { x: 151, y: 355, w: 64, h: 128 }, // outer
    front: { x: 217, y: 355, w: 64, h: 128 },
  };

  const LEFT_ARM = {
    up: { x: 308, y: 289, w: 64, h: 64 },
    front: { x: 308, y: 355, w: 64, h: 128 },
    left: { x: 374, y: 355, w: 64, h: 128 }, // outer
    back: { x: 440, y: 355, w: 64, h: 128 },
    right: { x: 506, y: 355, w: 64, h: 128 }, // inner
  };

  const stickers = Array.isArray(cfg.stickers) ? cfg.stickers : [];

  // --- 1. TORSO BASE PANELS (with Base Pattern seamlessly mapped) ---
  fillUVIsland(ctx, TORSO.up, cfg.bodyColor, { weaveStrength: 0.75, patternCfg: cfg, patternUnitSize: 128 });
  fillUVIsland(ctx, TORSO.right, cfg.bodyColor, { weaveStrength: 0.75, topShadow: 0.14, patternCfg: cfg, patternUnitSize: 128 });
  fillUVIsland(ctx, TORSO.front, cfg.bodyColor, { weaveStrength: 0.85, topShadow: 0.08, patternCfg: cfg, patternUnitSize: 128 });
  fillUVIsland(ctx, TORSO.left, cfg.bodyColor, { weaveStrength: 0.75, topShadow: 0.14, patternCfg: cfg, patternUnitSize: 128 });
  fillUVIsland(ctx, TORSO.back, cfg.bodyColor, { weaveStrength: 0.85, topShadow: 0.1, patternCfg: cfg, patternUnitSize: 128 });
  fillUVIsland(ctx, TORSO.down, isCloak ? cfg.bodyColor : cfg.ribColor, { weaveStrength: 0.65 });

  // Torso Top: Garment-specific collar ring + transparent neck hole
  {
    const { x, y, w, h } = TORSO.up;
    const ncx = x + w * 0.5;
    const ncy = y + h * 0.52;
    ctx.save();
    if (hasHood) {
      // Hood rim shading around shoulders with contrast lining
      ctx.fillStyle = rgbaStr(cfg.liningColor, 0.95);
      ctx.beginPath();
      ctx.ellipse(ncx, ncy, 33, 21, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (garmentType === 'cloak') {
      // Tall anime high-collar top ring: outer cloak shell + contrasting inner lining trim
      ctx.fillStyle = cfg.bodyColor;
      ctx.beginPath();
      ctx.ellipse(ncx, ncy, 35, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.42)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = rgbaStr(cfg.liningColor, 0.96);
      ctx.beginPath();
      ctx.ellipse(ncx, ncy, 30, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Center front trim split meeting the front zipper
      ctx.fillStyle = cfg.liningColor;
      ctx.fillRect(ncx - 6, ncy + 12, 12, 12);
      ctx.fillStyle = '#0d1018';
      ctx.fillRect(ncx - 2, ncy + 13, 4, 11);
    } else {
      // Ribbed crewneck or stand bomber collar ring around neckline
      const isBomber = garmentType === 'jacket';
      ctx.fillStyle = cfg.ribColor;
      ctx.beginPath();
      ctx.ellipse(ncx, ncy, isBomber ? 34 : 32, isBomber ? 22 : 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.38)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Subtle radial knit rib ticks on top collar ring
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(ncx + Math.cos(a) * 24, ncy + Math.sin(a) * 14);
        ctx.lineTo(ncx + Math.cos(a) * (isBomber ? 33 : 31), ncy + Math.sin(a) * (isBomber ? 21 : 19));
        ctx.stroke();
      }
      if (isBomber) {
        // Subtle front zipper split notch on bomber collar top edge
        ctx.fillStyle = '#0d1018';
        ctx.fillRect(ncx - 2, ncy + 13, 4, 10);
      }
    }

    // Cut transparent neck hole cleanly
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.ellipse(ncx, ncy, 25, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Waist Hem: Ribbed hem on standard garments; sleek open tailored cloak hem (no ribbing) on cloaks
  const hemH = isCloak ? 0 : 15;
  if (!isCloak) {
    for (const panel of [TORSO.right, TORSO.front, TORSO.left, TORSO.back]) {
      drawRibBand(ctx, panel.x, panel.y + panel.h - hemH, panel.w, hemH, cfg.ribColor);
    }
  } else {
    for (const panel of [TORSO.right, TORSO.front, TORSO.left, TORSO.back]) {
      drawClassicCloakOpenHem(ctx, panel.x, panel.y + panel.h, panel.w, cfg.liningColor);
    }
  }

  // --- 2. TORSO FRONT DETAILS (Garment-aware Collar, Pockets, Zipper, Drawstrings & Prints) ---
  {
    const { x, y, w, h } = TORSO.front;
    const collarCx = x + w * 0.5;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    // Subtle fabric fold shadows from shoulders
    const shGrad = ctx.createLinearGradient(x, y, x + w, y);
    shGrad.addColorStop(0, 'rgba(0,0,0,0.16)');
    shGrad.addColorStop(0.14, 'rgba(0,0,0,0)');
    shGrad.addColorStop(0.86, 'rgba(0,0,0,0)');
    shGrad.addColorStop(1, 'rgba(0,0,0,0.16)');
    ctx.fillStyle = shGrad;
    ctx.fillRect(x, y, w, h);

    // Chest Graphic / Custom Uploaded Image (cleanly framed between collar & lower pockets)
    const chestBox = { x: x + 16, y: y + 21, w: 96, h: 52 };
    if (isDrawableImage(cfg.customImage)) {
      if (cfg.graphicId && cfg.graphicId !== 'none') {
        ctx.save();
        ctx.globalAlpha = 0.25;
        renderFrontGraphic(ctx, cfg.graphicId, palette, chestBox);
        ctx.restore();
      }
      renderCustomImage(ctx, cfg.customImage, cfg, chestBox);
    } else if (cfg.graphicId && cfg.graphicId !== 'none') {
      renderFrontGraphic(ctx, cfg.graphicId, palette, chestBox);
    }

    // Front Multi-Stickers mapped directly into Torso Front UV island
    ctx.save();
    ctx.translate(x, y);
    renderZoneStickers(ctx, stickers, 'front', w, h - hemH, { sizeRef: Math.min(w, h) });
    ctx.restore();

    // Garment-specific Front Pockets (omitted on crewneck & long cloaks)
    const pTopY = y + 76;
    const pBotY = y + h - hemH;

    if (garmentType === 'hoodie') {
      // Pullover Kangaroo Pocket (bottom front above ribbed hem)
      ctx.beginPath();
      ctx.moveTo(x + 27, pTopY);
      ctx.lineTo(x + w - 27, pTopY);
      ctx.lineTo(x + w - 16, pTopY + 13);
      ctx.lineTo(x + w - 19, pBotY);
      ctx.lineTo(x + 19, pBotY);
      ctx.lineTo(x + 16, pTopY + 13);
      ctx.closePath();

      ctx.fillStyle = cfg.pocketColor;
      ctx.fill();

      const pGrad = ctx.createLinearGradient(x, pTopY, x, pBotY);
      pGrad.addColorStop(0, 'rgba(255,255,255,0.06)');
      pGrad.addColorStop(0.6, 'rgba(0,0,0,0.04)');
      pGrad.addColorStop(1, 'rgba(0,0,0,0.2)');
      ctx.fillStyle = pGrad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(0,0,0,0.42)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 0.9;
      ctx.setLineDash([2.5, 2]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Angled hand-entry shadow slots
      ctx.strokeStyle = 'rgba(0,0,0,0.58)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x + 26, pTopY + 2);
      ctx.lineTo(x + 17, pTopY + 14);
      ctx.moveTo(x + w - 26, pTopY + 2);
      ctx.lineTo(x + w - 17, pTopY + 14);
      ctx.stroke();
    } else if (hasSplitPockets) {
      // Split Left & Right Front Pockets cleanly separated around the center zipper
      for (const dir of [-1, 1]) {
        const innerX = collarCx + dir * 10;
        const outerTopX = collarCx + dir * 36;
        const outerMidX = collarCx + dir * 48;
        const outerBotX = collarCx + dir * 45;

        ctx.beginPath();
        ctx.moveTo(innerX, pTopY);
        ctx.lineTo(outerTopX, pTopY);
        ctx.lineTo(outerMidX, pTopY + 13);
        ctx.lineTo(outerBotX, pBotY);
        ctx.lineTo(innerX, pBotY);
        ctx.closePath();

        ctx.fillStyle = cfg.pocketColor;
        ctx.fill();

        const pGrad = ctx.createLinearGradient(x, pTopY, x, pBotY);
        pGrad.addColorStop(0, 'rgba(255,255,255,0.06)');
        pGrad.addColorStop(0.6, 'rgba(0,0,0,0.04)');
        pGrad.addColorStop(1, 'rgba(0,0,0,0.22)');
        ctx.fillStyle = pGrad;
        ctx.fill();

        ctx.strokeStyle = 'rgba(0,0,0,0.44)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Topstitch trim
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 0.85;
        ctx.setLineDash([2.2, 1.8]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Angled outer welt hand-entry shadow slot
        ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(outerTopX + dir * 1, pTopY + 2);
        ctx.lineTo(outerMidX - dir * 1, pTopY + 14);
        ctx.stroke();
      }
    }

    // Garment-specific Front Neckline Collar
    if (hasHood) {
      // Hood Collar Overlap & Lining Peek
      ctx.fillStyle = cfg.liningColor;
      ctx.beginPath();
      ctx.ellipse(collarCx, y + 3, 27, 13, 0, 0, Math.PI);
      ctx.fill();

      // Rolled outer collar lip
      ctx.strokeStyle = cfg.bodyColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(collarCx, y + 4, 29, 15, 0, 0.08 * Math.PI, 0.92 * Math.PI);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(collarCx, y + 6, 29, 15, 0, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
    } else if (garmentType === 'crewneck') {
      // Clean ribbed crewneck collar (no drawstrings, no eyelets)
      drawClassicRibbedCollarBand(ctx, collarCx, y, cfg.ribColor, {
        isStand: false,
        isBack: false,
        splitCenter: false,
      });
    } else if (garmentType === 'jacket') {
      // Stand ribbed bomber collar cleanly meeting the front zipper
      drawClassicRibbedCollarBand(ctx, collarCx, y, cfg.ribColor, {
        isStand: true,
        isBack: false,
        splitCenter: true,
      });
    } else if (garmentType === 'cloak') {
      // Tall anime high-collar trim with contrasting inner lining
      drawClassicHighCollarBand(ctx, collarCx, y, cfg.bodyColor, cfg.liningColor, { isBack: false });
    }

    // Center Front Metallic Zipper Placket (jackets & long cloaks) — single clean pass down full torso
    if (hasZipper) {
      const zipStartY = hasHood ? y + 13 : y + 6;
      const zipPullY = hasHood ? y + 21 : y + 16;
      drawClassicFrontZipper(ctx, collarCx, zipStartY, y + h, {
        pullY: zipPullY,
        trimColor: isCloak ? cfg.liningColor : null,
      });
    }

    // Metallic Grommet Eyelets + Hanging Drawstrings with Metallic Aglets (hoodie & jacket-hood only; omitted on cloaks)
    if (hasDrawstrings) {
      const eyeletOffset = hasZipper ? 13.5 : 11;
      for (const dir of [-1, 1]) {
        const ex = collarCx + dir * eyeletOffset;
        const ey = y + 17;

        // Eyelet ring
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(ex, ey, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Subtle cord drop shadow
        ctx.strokeStyle = 'rgba(0,0,0,0.38)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ex + 0.8, ey + 1.5);
        ctx.quadraticCurveTo(ex + dir * 2.4, ey + 16, ex + dir * 1.4, ey + 31);
        ctx.stroke();

        // Drawstring cord
        ctx.strokeStyle = cfg.drawstringColor;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(ex, ey + 1);
        ctx.quadraticCurveTo(ex + dir * 1.6, ey + 15, ex + dir * 0.8, ey + 30);
        ctx.stroke();

        // Metallic aglet tip
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(ex + dir * 0.9, ey + 27);
        ctx.lineTo(ex + dir * 0.8, ey + 32);
        ctx.stroke();
      }
    }

    // Transparent notch at very top center of neckline so avatar neck transitions cleanly
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.ellipse(collarCx, y, 21, garmentType === 'jacket' || garmentType === 'cloak' ? 5.5 : 7, 0, 0, Math.PI);
    ctx.fill();

    ctx.restore();
  }

  // --- 3. TORSO BACK DETAILS (Garment-aware Hood Drape vs Collar + Back Print) ---
  {
    const { x, y, w, h } = TORSO.back;
    const hcx = x + w * 0.5;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    // Subtle side contour shading
    const shGrad = ctx.createLinearGradient(x, y, x + w, y);
    shGrad.addColorStop(0, 'rgba(0,0,0,0.16)');
    shGrad.addColorStop(0.14, 'rgba(0,0,0,0)');
    shGrad.addColorStop(0.86, 'rgba(0,0,0,0)');
    shGrad.addColorStop(1, 'rgba(0,0,0,0.16)');
    ctx.fillStyle = shGrad;
    ctx.fillRect(x, y, w, h);

    // Oversized Back Streetwear Graphic (more vertical headroom when hoodless or open-hem cloak)
    const backBox = hasHood
      ? { x: x + 14, y: y + 32, w: 100, h: isCloak ? 86 : 78 }
      : { x: x + 14, y: y + 20, w: 100, h: isCloak ? 96 : 86 };
    if (cfg.graphicId && cfg.graphicId !== 'none') {
      renderBackGraphic(ctx, cfg.graphicId, palette, backBox);
    }

    // Back Multi-Stickers mapped directly into Torso Back UV island
    ctx.save();
    ctx.translate(x, y);
    renderZoneStickers(ctx, stickers, 'back', w, h - hemH, { sizeRef: Math.min(w, h) });
    ctx.restore();

    if (hasHood) {
      // Sculpted 2D Hood Back Drape layered across upper back
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath();
      ctx.moveTo(x + 22, y);
      ctx.quadraticCurveTo(x + 24, y + 31, hcx, y + 33);
      ctx.quadraticCurveTo(x + w - 24, y + 31, x + w - 22, y);
      ctx.closePath();
      ctx.fill();

      // Hood drape outer shell
      ctx.fillStyle = cfg.bodyColor;
      ctx.beginPath();
      ctx.moveTo(x + 24, y);
      ctx.quadraticCurveTo(x + 26, y + 27, hcx, y + 29);
      ctx.quadraticCurveTo(x + w - 26, y + 27, x + w - 24, y);
      ctx.closePath();
      ctx.fill();

      // Center hood crown seam & draped fold highlight
      const foldGrad = ctx.createLinearGradient(x, y, x, y + 29);
      foldGrad.addColorStop(0, 'rgba(255,255,255,0.08)');
      foldGrad.addColorStop(0.55, 'rgba(0,0,0,0.04)');
      foldGrad.addColorStop(1, 'rgba(0,0,0,0.22)');
      ctx.fillStyle = foldGrad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(0,0,0,0.34)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(hcx, y);
      ctx.lineTo(hcx, y + 28);
      ctx.stroke();

      // Subtle peek of contrast hood lining along top collar fold
      ctx.fillStyle = cfg.liningColor;
      ctx.beginPath();
      ctx.ellipse(hcx, y + 2, 24, 5, 0, 0, Math.PI);
      ctx.fill();
    } else if (garmentType === 'crewneck') {
      // Clean ribbed crewneck back neckline (no back hood drape)
      drawClassicRibbedCollarBand(ctx, hcx, y - 1, cfg.ribColor, {
        isStand: false,
        isBack: true,
        splitCenter: false,
      });
    } else if (garmentType === 'jacket') {
      // Stand ribbed bomber back collar band (no back hood drape)
      drawClassicRibbedCollarBand(ctx, hcx, y - 1, cfg.ribColor, {
        isStand: true,
        isBack: true,
        splitCenter: false,
      });
    } else if (garmentType === 'cloak') {
      // Tall anime high-collar back trim (no back hood drape)
      drawClassicHighCollarBand(ctx, hcx, y - 1, cfg.bodyColor, cfg.liningColor, { isBack: true });
    }

    ctx.restore();
  }

  // --- 4. LEFT & RIGHT ARM SLEEVES (Ribbed Cuffs vs Wide Open Cloak Sleeve Hems; Transparent Hands) ---
  const cuffStartOffset = isCloak ? 109 : 94; // cloak runs clean open sleeve down to y=464; standard has 15px rib cuff
  const cuffHeight = isCloak ? 0 : 15; // both end at y=464, leaving bottom 19px transparent for hands

  const renderArmGroup = (arm, outerKey, stickerZone) => {
    fillUVIsland(ctx, arm.up, cfg.sleeveColor, { weaveStrength: 0.75, patternCfg: cfg, patternUnitSize: 128 });

    for (const [key, rect] of Object.entries(arm)) {
      if (key === 'up') continue;
      // Draw sleeve fleece from shoulder down to wrist hem (leaving bottom wrist/hand transparent)
      const sleeveRect = { x: rect.x, y: rect.y, w: rect.w, h: cuffStartOffset };
      fillUVIsland(ctx, sleeveRect, cfg.sleeveColor, {
        weaveStrength: 0.8,
        topShadow: 0.1,
        bottomShadow: 0.12,
        patternCfg: cfg,
        patternUnitSize: 128,
      });

      // Subtle elbow crease shading across mid-sleeve
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(rect.x, rect.y + 52, rect.w, 6);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fillRect(rect.x, rect.y + 49, rect.w, 3);
      ctx.restore();

      // Matching sleeve graphic accent on the outer arm panel (and stripes wrap nicely on tokyo-crest)
      if (key === outerKey || cfg.graphicId === 'tokyo-crest') {
        ctx.save();
        ctx.beginPath();
        ctx.rect(sleeveRect.x, sleeveRect.y, sleeveRect.w, sleeveRect.h);
        ctx.clip();
        ctx.translate(sleeveRect.x, sleeveRect.y);
        renderSleeveAccent(ctx, cfg.graphicId, sleevePalette, sleeveRect.w, sleeveRect.h);
        ctx.restore();
      }

      // Independent Left / Right Sleeve Multi-Stickers mapped onto the outer arm panel
      if (key === outerKey) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(sleeveRect.x, sleeveRect.y, sleeveRect.w, sleeveRect.h);
        ctx.clip();
        ctx.translate(sleeveRect.x, sleeveRect.y);
        renderZoneStickers(ctx, stickers, stickerZone, sleeveRect.w, sleeveRect.h, {
          sizeRef: sleeveRect.h,
        });
        ctx.restore();
      }

      // Ribbed wrist cuff (standard) OR wide open cloak sleeve hem with contrasting lining rim (cloaks)
      if (!isCloak) {
        drawRibBand(ctx, rect.x, rect.y + cuffStartOffset, rect.w, cuffHeight, cfg.ribColor);
      } else {
        drawClassicCloakOpenHem(ctx, rect.x, rect.y + cuffStartOffset, rect.w, cfg.liningColor);
      }
    }
  };

  renderArmGroup(RIGHT_ARM, 'right', 'rightSleeve');
  renderArmGroup(LEFT_ARM, 'left', 'leftSleeve');

  const dataURL = canvas.toDataURL('image/png');

  // Trigger browser PNG download unless explicitly suppressed (`options.download === false`)
  if (options.download !== false && typeof document !== 'undefined') {
    const link = document.createElement('a');
    link.href = dataURL;
    link.download =
      typeof options.filename === 'string' && options.filename.trim()
        ? options.filename.trim()
        : `roblox-${garmentType}-classic-585x559.png`;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return dataURL;
}
