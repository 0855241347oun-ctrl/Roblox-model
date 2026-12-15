/**
 * Roblox 3D Hoodie Studio — Procedural 3D Hoodie & Stylized R15 Mannequin Geometry
 *
 * Exports:
 *   createRobloxHoodie(THREE, textures, options)
 *
 * Coordinate convention:
 *   - Floor at y = 0.00, avatar centered at (x = 0, z = 0), facing +Z.
 *   - Torso spans y ≈ 0.95 – 1.67, waist rib y ≈ 0.855 – 0.97.
 *   - Head spans y ≈ 1.72 – 2.16; hood-up crown reaches y ≈ 2.31.
 *   - Front panel (+Z) and Back panel (-Z) carry right-side-up, non-mirrored UVs
 *     with shared analytical seam normals for seamless studio shading.
 */

export const GARMENT_TYPES = [
  { id: 'hoodie', name: 'Pullover Hoodie', nameTh: 'เสื้อฮู้ด', hasHood: true },
  { id: 'crewneck', name: 'Crewneck', nameTh: 'สเวตเตอร์ (ไร้ฮู้ด)', hasHood: false },
  { id: 'jacket-hood', name: 'Zip Hooded Jacket', nameTh: 'แจ็คเก็ตมีฮู้ด', hasHood: true },
  { id: 'jacket', name: 'Bomber Jacket', nameTh: 'แจ็คเก็ต (ไร้ฮู้ด)', hasHood: false },
  { id: 'cloak-hood', name: 'Hooded Long Cloak', nameTh: 'เสื้อคลุมยาวมีฮู้ด', hasHood: true },
  { id: 'cloak', name: 'High-Collar Cloak', nameTh: 'เสื้อคลุมยาวคอตั้ง', hasHood: false },
];

const GARMENT_META = Object.fromEntries(GARMENT_TYPES.map((g) => [g.id, g]));

const DEFAULT_OPTIONS = {
  garmentType: 'hoodie',
  detailLevel: 'ugc',
  hoodUp: false,
  showMannequin: true,
  wireframe: false,
  fabricRoughness: 0.82,
  bodyColor: '#18181b',
  sleeveColor: '#18181b',
  ribColor: '#111114',
  liningColor: '#27272a',
  drawstringColor: '#e4e4e7',
  pocketColor: '#18181b',
};

const DETAIL_PRESETS = {
  // Strictly <= 3,800 triangles for ALL 4 garment types (both Hood Down & Hood Up!)
  // complying with Roblox Marketplace UGC's 4,000-triangle hard cap while keeping sculpted silhouettes.
  ugc: {
    torsoNu: 14,
    torsoNv: 12,
    neckNu: 14,
    neckNv: 2,
    waistNu: 24,
    waistNv: 5,
    waistFlutes: 0,
    pocketNu: 12,
    pocketNv: 7,
    pocketInnerNu: 4,
    pocketInnerNv: 3,
    splitPocketNu: 6,
    splitPocketNv: 6,
    splitPocketInnerNu: 3,
    splitPocketInnerNv: 3,
    ribCollarNu: 22,
    ribCollarNv: 6,
    bomberCollarNu: 22,
    bomberCollarNv: 7,
    ribCollarFlutes: 0,
    zipperTapeNu: 4,
    zipperTapeNv: 12,
    zipperTrackNu: 3,
    zipperTrackNv: 12,
    zipperTeethWave: false,
    zipperBoxSegs: 1,
    cloakNu: 14,
    cloakNv: 17,
    cloakHemNu: 24,
    cloakHemNv: 3,
    cloakSleeveNu: 13,
    cloakSleeveNv: 15,
    cloakCuffLiningNv: 3,
    cloakZipTapeNv: 16,
    cloakZipTrackNv: 16,
    highCollarNu: 22,
    highCollarNv: 8,
    sleeveNu: 13,
    sleeveNv: 14,
    cuffNu: 13,
    cuffNv: 4,
    cuffFlutes: 0,
    hoodDownCollarNu: 18,
    hoodDownCollarNv: 6,
    hoodDownDrapeNu: 16,
    hoodDownDrapeNv: 13,
    hoodUpNu: 18,
    hoodUpOuter: 7,
    hoodUpRim: 3,
    hoodUpInner: 6,
    hoodUpSkirtNu: 16,
    hoodUpSkirtNv: 3,
    grommetRadial: 4,
    grommetTubular: 10,
    grommetHoleSegs: 6,
    cordTubular: 11,
    cordRadial: 6,
    agletRadial: 8,
    agletCapW: 6,
    agletCapH: 3,
    includeStitches: false,
  },
  // High-poly Studio HD (~30K visible hoodie triangles) for ultra-close showcase renders
  hd: {
    torsoNu: 44,
    torsoNv: 34,
    neckNu: 44,
    neckNv: 8,
    waistNu: 96,
    waistNv: 16,
    waistFlutes: 56,
    pocketNu: 36,
    pocketNv: 22,
    pocketInnerNu: 18,
    pocketInnerNv: 12,
    splitPocketNu: 16,
    splitPocketNv: 16,
    splitPocketInnerNu: 8,
    splitPocketInnerNv: 8,
    ribCollarNu: 56,
    ribCollarNv: 14,
    bomberCollarNu: 56,
    bomberCollarNv: 16,
    ribCollarFlutes: 44,
    zipperTapeNu: 6,
    zipperTapeNv: 32,
    zipperTrackNu: 5,
    zipperTrackNv: 64,
    zipperTeethWave: true,
    zipperBoxSegs: 2,
    cloakNu: 44,
    cloakNv: 48,
    cloakHemNu: 72,
    cloakHemNv: 8,
    cloakSleeveNu: 36,
    cloakSleeveNv: 38,
    cloakCuffLiningNv: 8,
    cloakZipTapeNv: 48,
    cloakZipTrackNv: 96,
    highCollarNu: 56,
    highCollarNv: 18,
    sleeveNu: 36,
    sleeveNv: 38,
    cuffNu: 48,
    cuffNv: 14,
    cuffFlutes: 28,
    hoodDownCollarNu: 56,
    hoodDownCollarNv: 16,
    hoodDownDrapeNu: 52,
    hoodDownDrapeNv: 36,
    hoodUpNu: 56,
    hoodUpOuter: 22,
    hoodUpRim: 6,
    hoodUpInner: 16,
    hoodUpSkirtNu: 48,
    hoodUpSkirtNv: 10,
    grommetRadial: 10,
    grommetTubular: 22,
    grommetHoleSegs: 16,
    cordTubular: 32,
    cordRadial: 10,
    agletRadial: 14,
    agletCapW: 12,
    agletCapH: 8,
    includeStitches: true,
  },
};

// ---------------------------------------------------------------------------
// Math & Surface Utilities
// ---------------------------------------------------------------------------

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function sgnPow(val, exp) {
  return (val < 0 ? -1 : 1) * Math.pow(Math.abs(val), exp);
}

/**
 * Evaluates a point on a 2D superellipse:
 *   x = a * sgn(cos θ) * |cos θ|^(2/n)
 *   z = b * sgn(sin θ) * |sin θ|^(2/n)
 */
function superellipse(theta, a, b, n) {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const exp = 2.0 / n;
  return {
    x: a * sgnPow(c, exp),
    z: b * sgnPow(s, exp),
  };
}

/**
 * Derives a subtle contrasting top-stitch thread color from a base fabric hex.
 */
function computeStitchColor(THREE, baseHex) {
  const col = new THREE.Color(baseHex || '#18181b');
  const hsl = { h: 0, s: 0, l: 0 };
  col.getHSL(hsl);
  if (hsl.l < 0.35) {
    hsl.l = Math.min(0.48, hsl.l + 0.14);
    hsl.s = Math.max(0, hsl.s * 0.75);
  } else {
    hsl.l = Math.max(0.12, hsl.l - 0.14);
  }
  return new THREE.Color().setHSL(hsl.h, hsl.s, hsl.l);
}

/**
 * Derives a softly lifted sheen color for realistic cotton fleece grazing light.
 */
function computeSheenColor(THREE, baseHex) {
  const col = new THREE.Color(baseHex || '#18181b');
  const hsl = { h: 0, s: 0, l: 0 };
  col.getHSL(hsl);
  hsl.l = Math.min(0.85, hsl.l + 0.24);
  hsl.s = Math.max(0, hsl.s * 0.65);
  return new THREE.Color().setHSL(hsl.h, hsl.s, hsl.l);
}

/**
 * Derives a recessed interior shadow color for pocket openings / deep folds.
 */
function computeShadowFabricColor(THREE, baseHex) {
  const col = new THREE.Color(baseHex || '#18181b');
  return col.multiplyScalar(0.32);
}

/**
 * Builds an indexed BufferGeometry from a parametric (uIdx, vIdx) grid.
 * evalFn(i, j, nu, nv) must return { x, y, z, u, v, nx?, ny?, nz? }.
 */
function buildParametricGrid(THREE, nu, nv, evalFn, options = {}) {
  const { flipWinding = false, customNormals = false } = options;
  const vertCount = (nu + 1) * (nv + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const normals = customNormals ? new Float32Array(vertCount * 3) : null;

  let pIdx = 0;
  let uvIdx = 0;
  let nIdx = 0;

  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const sample = evalFn(i, j, nu, nv);
      positions[pIdx++] = sample.x;
      positions[pIdx++] = sample.y;
      positions[pIdx++] = sample.z;
      uvs[uvIdx++] = sample.u;
      uvs[uvIdx++] = sample.v;
      if (normals) {
        normals[nIdx++] = sample.nx;
        normals[nIdx++] = sample.ny;
        normals[nIdx++] = sample.nz;
      }
    }
  }

  const indices = [];
  const stride = nu + 1;
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * stride + i;
      const b = a + 1;
      const c = (j + 1) * stride + i;
      const d = c + 1;
      if (!flipWinding) {
        indices.push(a, b, d, a, d, c);
      } else {
        indices.push(a, d, b, a, c, d);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  if (normals) {
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  } else {
    geo.computeVertexNormals();
  }
  return geo;
}

/**
 * Computes an outward surface normal via central finite differences on evalPoint(a, b),
 * where `a` increases roughly right/around and `b` increases roughly up.
 */
function finiteDiffNormal(evalPoint, a, b, epsA, epsB, flip = false) {
  const pa1 = evalPoint(a + epsA, b);
  const pa0 = evalPoint(a - epsA, b);
  const pb1 = evalPoint(a, b + epsB);
  const pb0 = evalPoint(a, b - epsB);

  const tax = pa1.x - pa0.x;
  const tay = pa1.y - pa0.y;
  const taz = pa1.z - pa0.z;

  const tbx = pb1.x - pb0.x;
  const tby = pb1.y - pb0.y;
  const tbz = pb1.z - pb0.z;

  // Cross(Ta, Tb)
  let nx = tay * tbz - taz * tby;
  let ny = taz * tbx - tax * tbz;
  let nz = tax * tby - tay * tbx;

  if (flip) {
    nx = -nx;
    ny = -ny;
    nz = -nz;
  }

  const len = Math.hypot(nx, ny, nz) || 1;
  return { nx: nx / len, ny: ny / len, nz: nz / len };
}

// ---------------------------------------------------------------------------
// Sculpted Hoodie Torso Field (Shared by Torso Shell & Kangaroo Pocket)
// ---------------------------------------------------------------------------

/**
 * Evaluates a point on the sculpted oversized streetwear hoodie torso shell.
 *   theta ∈ [0, 2π]: 0 = +X (left side), π/2 = +Z (front center),
 *                    π = -X (right side), 3π/2 = -Z (back center)
 *   v ∈ [0, 1]: 0 = waist hem join (y ≈ 0.955), 1 = neck collar ring (y ≈ 1.60–1.675)
 */
export function evalTorsoSurface(theta, v) {
  const vClamped = clamp(v, 0, 1);
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);

  // Oversized streetwear bloused waist transitioning into structured dropped shoulders
  const blouseRise = smoothstep(0.0, 0.16, vClamped);
  const upperBroaden = smoothstep(0.16, 0.76, vClamped);
  const hemPillow = Math.sin(clamp(vClamped / 0.14, 0, 1) * Math.PI) * 0.013;

  let a = 0.428 + 0.032 * blouseRise + 0.022 * upperBroaden + hemPillow;
  let b = 0.266 + 0.026 * blouseRise - 0.010 * upperBroaden + hemPillow * 0.85;
  let n = 2.68;

  // Vertical profile: straight bloused body up to v = 0.76, then curved shoulder rollover to collar
  let y;
  if (vClamped <= 0.76) {
    y = 0.955 + (vClamped / 0.76) * 0.585; // 0.955 → 1.540
  } else {
    const p = (vClamped - 0.76) / 0.24; // 0 → 1 across shoulder cap
    const ang = p * Math.PI * 0.5;
    const capX = Math.pow(Math.cos(ang), 0.72);
    const capZ = Math.pow(Math.cos(ang), 0.82);
    const capY = Math.sin(ang);

    const aShoulder = 0.482;
    const bShoulder = 0.282;
    const aNeck = 0.184;
    const bNeck = 0.172;

    a = lerp(aNeck, aShoulder, capX);
    b = lerp(bNeck, bShoulder, capZ);
    n = lerp(2.68, 2.05, smoothstep(0.15, 0.95, p));

    // Natural dropped-shoulder slope + realistic scooped front throat neckline
    const frontFactor = Math.pow(Math.max(0, sinT), 1.65);
    const sideDrop = Math.pow(Math.abs(cosT), 2.0) * Math.sin(p * Math.PI) * 0.022;
    const collarHeight = 1.672 - 0.068 * frontFactor;
    y = 1.540 + (collarHeight - 1.540) * capY - sideDrop;
  }

  const se = superellipse(theta, a, b, n);
  let x = se.x;
  let z = se.z;

  // Subtle anatomical chest fullness (+Z) and upper back contour (-Z)
  const chestEnv = Math.exp(-Math.pow((vClamped - 0.56) / 0.23, 2));
  const backEnv = Math.exp(-Math.pow((vClamped - 0.60) / 0.23, 2));
  const frontMask = Math.pow(Math.max(0, sinT), 2.0);
  const backMask = Math.pow(Math.max(0, -sinT), 2.0);

  z += 0.015 * frontMask * chestEnv;
  z -= 0.011 * backMask * backEnv;

  // Subtle natural heavyweight fleece vertical drape folds near lower sides (flat on chest/back prints)
  const drapeEnv = Math.pow(1 - smoothstep(0.0, 0.44, vClamped), 1.45);
  const sideBias = 0.22 + 0.78 * Math.pow(Math.abs(cosT), 1.4);
  const drapeWave =
    (Math.sin(theta * 5.0 + 0.35) * 0.0052 + Math.cos(theta * 8.0 - 0.5) * 0.0024) *
    drapeEnv *
    sideBias;
  const rLen = Math.hypot(x, z) || 1;
  x += (x / rLen) * drapeWave;
  z += (z / rLen) * drapeWave;

  // Very subtle upper-shoulder rounding outward for dropped-shoulder silhouette
  const shoulderFull = Math.exp(-Math.pow((vClamped - 0.74) / 0.10, 2)) * Math.pow(Math.abs(cosT), 3.0);
  x += Math.sign(x) * shoulderFull * 0.008;

  return { x, y, z };
}

/**
 * Builds the seamless 2-group torso BufferGeometry:
 *   Group 0 (material 0 = frontPanel): Front half (+Z), u ∈ [0, 1] left-to-right, v ∈ [0, 1] bottom-to-top
 *   Group 1 (material 1 = backPanel):  Back half (-Z),  u ∈ [0, 1] left-to-right when viewed from -Z, v ∈ [0, 1] bottom-to-top
 * Analytical normals are shared across the left/right side seams so lighting is completely continuous.
 */
function buildTorsoGeometry(THREE, cfg) {
  const nu = cfg.torsoNu;
  const nv = cfg.torsoNv;
  const halfVerts = (nu + 1) * (nv + 1);
  const totalVerts = halfVerts * 2;

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);

  const aRef = 0.472;
  const yMin = 0.955;
  const yMax = 1.668;
  const epsT = 0.0025;
  const epsV = 0.0025;

  // Helper to evaluate analytical outward normal on evalTorsoSurface.
  // Because increasing theta runs counter-clockwise in XZ (+X -> +Z -> -X),
  // (-∂P/∂θ) × (∂P/∂v) points strictly OUTWARD everywhere.
  function torsoNormal(theta, v) {
    const vc = clamp(v, epsV, 1 - epsV);
    return finiteDiffNormal(evalTorsoSurface, theta, vc, epsT, epsV, true);
  }

  let pIdx = 0;
  let nIdx = 0;
  let uvIdx = 0;

  // --- HALF 0: FRONT PANEL (+Z) ---
  // i = 0..nu sweeps theta from π (-X, viewer's left) → π/2 (+Z) → 0 (+X, viewer's right)
  for (let j = 0; j <= nv; j++) {
    const vParam = j / nv;
    for (let i = 0; i <= nu; i++) {
      const t = i / nu; // 0 (-X) → 1 (+X)
      const theta = Math.PI * (1 - t); // π → 0
      const pt = evalTorsoSurface(theta, vParam);
      const nrm = torsoNormal(theta, vParam);

      positions[pIdx++] = pt.x;
      positions[pIdx++] = pt.y;
      positions[pIdx++] = pt.z;

      normals[nIdx++] = nrm.nx;
      normals[nIdx++] = nrm.ny;
      normals[nIdx++] = nrm.nz;

      // Distortion-minimized chest UV: nearly 1:1 aspect ratio across chest, strictly monotonic to side seams
      const u = clamp(0.5 + 0.40 * (pt.x / aRef) + 0.10 * (2 * t - 1), 0.001, 0.999);
      const vUv = clamp((pt.y - yMin) / (yMax - yMin), 0.001, 0.999);
      uvs[uvIdx++] = u;
      uvs[uvIdx++] = vUv;
    }
  }

  // --- HALF 1: BACK PANEL (-Z) ---
  // i = 0..nu sweeps theta from 2π (+X, viewer's left when viewing back) → 3π/2 (-Z) → π (-X, viewer's right)
  for (let j = 0; j <= nv; j++) {
    const vParam = j / nv;
    for (let i = 0; i <= nu; i++) {
      const t = i / nu; // 0 (+X, back-viewer left) → 1 (-X, back-viewer right)
      const theta = Math.PI * (2 - t); // 2π → π
      const pt = evalTorsoSurface(theta, vParam);
      const nrm = torsoNormal(theta, vParam);

      positions[pIdx++] = pt.x;
      positions[pIdx++] = pt.y;
      positions[pIdx++] = pt.z;

      normals[nIdx++] = nrm.nx;
      normals[nIdx++] = nrm.ny;
      normals[nIdx++] = nrm.nz;

      // Right-side-up, non-mirrored back UV (when viewed from -Z, +X is screen left -> u = 0)
      const u = clamp(0.5 - 0.40 * (pt.x / aRef) + 0.10 * (2 * t - 1), 0.001, 0.999);
      const vUv = clamp((pt.y - yMin) / (yMax - yMin), 0.001, 0.999);
      uvs[uvIdx++] = u;
      uvs[uvIdx++] = vUv;
    }
  }

  const indices = [];
  const stride = nu + 1;

  // Front half triangles (Group 0)
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * stride + i;
      const b = a + 1;
      const c = (j + 1) * stride + i;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }
  const frontIndexCount = indices.length;

  // Back half triangles (Group 1)
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = halfVerts + j * stride + i;
      const b = a + 1;
      const c = halfVerts + (j + 1) * stride + i;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }
  const backIndexCount = indices.length - frontIndexCount;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.addGroup(0, frontIndexCount, 0);
  geo.addGroup(frontIndexCount, backIndexCount, 1);

  return geo;
}

/**
 * Builds an inner collar throat liner descending slightly inside the torso neckline
 * so looking into the neck never exposes empty backfaces.
 */
function buildNeckLinerGeometry(THREE, cfg) {
  const nu = cfg.neckNu;
  const nv = cfg.neckNv;
  return buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const t = i / nU;
      const theta = (1 - t) * Math.PI * 2;
      const vf = j / nV; // 0 = bottom inside torso, 1 = top at collar ring
      const topPt = evalTorsoSurface(theta, 1.0);
      const scale = lerp(0.86, 0.985, vf);
      return {
        x: topPt.x * scale,
        y: topPt.y - (1 - vf) * 0.085,
        z: topPt.z * scale,
        u: t * 2,
        v: vf,
      };
    },
    { flipWinding: true } // Inward-facing lining inside the collar cavity
  );
}

// ---------------------------------------------------------------------------
// Waist Ribbed Hem (With Genuine 3D Vertical Fluting & Rolled Inner Return)
// ---------------------------------------------------------------------------

function buildWaistRibGeometry(THREE, cfg) {
  const nu = cfg.waistNu;
  const nv = cfg.waistNv;
  const ribCount = cfg.waistFlutes;

  // Profile curves smoothly from inner rolled return → bottom edge → outer fluted rib → waist tuck
  return buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const t = i / nU;
      const theta = (1 - t) * Math.PI * 2; // Decreasing θ -> outward winding
      const vf = j / nV;

      let a, b, y, fluteAmp;
      if (vf < 0.25) {
        // Rolled inner bottom return (tucked upward inside the waistband)
        const p = vf / 0.25; // 0 = inner high, 1 = bottom rim
        const ang = p * Math.PI * 0.5;
        a = lerp(0.365, 0.398, Math.sin(ang));
        b = lerp(0.220, 0.246, Math.sin(ang));
        y = lerp(0.892, 0.856, 1 - Math.cos(ang));
        fluteAmp = 0.0012 * p;
      } else {
        // Outer sculpted ribbed waist band (cinched at bottom, meeting bloused torso at top)
        const p = (vf - 0.25) / 0.75; // 0 = bottom rim (0.856), 1 = top tuck (0.972)
        const ease = smoothstep(0, 1, p);
        a = lerp(0.398, 0.431, ease) + Math.sin(p * Math.PI) * 0.004;
        b = lerp(0.246, 0.268, ease) + Math.sin(p * Math.PI) * 0.003;
        y = lerp(0.856, 0.972, p);
        fluteAmp = 0.0042 * Math.sin(clamp(p * 1.05, 0, 1) * Math.PI * 0.95);
      }

      const se = superellipse(theta, a, b, 2.68);
      const flute = ribCount > 0 ? Math.cos(theta * ribCount) * fluteAmp : 0;
      const r = Math.hypot(se.x, se.z) || 1;

      return {
        x: se.x + (se.x / r) * flute,
        y,
        z: se.z + (se.z / r) * flute,
        u: t * 2.0,
        v: vf,
      };
    },
    { flipWinding: false }
  );
}

// ---------------------------------------------------------------------------
// Sculpted 3D Kangaroo Pocket (Conformal Pouch + Shadowed Openings + Stitch)
// ---------------------------------------------------------------------------

/**
 * Finds the front torso surface point matching horizontal coordinate xTarget
 * and torso vertical parameter vTorso using quick binary search on θ ∈ [0, π].
 */
function sampleFrontTorsoAtX(xTarget, vTorso) {
  let lo = 0.04;
  let hi = Math.PI - 0.04;
  for (let iter = 0; iter < 12; iter++) {
    const mid = 0.5 * (lo + hi);
    const pt = evalTorsoSurface(mid, vTorso);
    // As theta increases 0 → π, x decreases from +a → -a
    if (pt.x > xTarget) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  const theta = 0.5 * (lo + hi);
  const pt = evalTorsoSurface(theta, vTorso);
  const nrm = finiteDiffNormal(evalTorsoSurface, theta, clamp(vTorso, 0.01, 0.98), 0.0025, 0.0025, true);
  return { pt, nrm, theta };
}

function pocketHalfWidth(v) {
  // Lower straight side (v: 0..0.28), then classic slanted hand-entry opening tapering up to top bar (v: 1)
  const slant = smoothstep(0.22, 0.96, v);
  return lerp(0.264, 0.168, slant);
}

function buildKangarooPocketGroup(THREE, pocketMat, interiorMat, stitchMat, cfg) {
  const group = new THREE.Group();
  group.name = 'Hoodie_KangarooPocketGroup';

  const vTorsoMin = 0.025; // y ≈ 0.974 (flush above waist rib)
  const vTorsoMax = 0.332; // y ≈ 1.211 (clears front graphic safe zone v >= 0.341 completely!)

  // --- 1. Sculpted Outer Pouch Shell with Rolled Opening Lips ---
  const nu = cfg.pocketNu;
  const nv = cfg.pocketNv;

  const pouchGeo = buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const uf = i / nU; // 0..1 across width (includes rolled left/right hand-entry lips!)
      const vf = j / nV; // 0..1 bottom-to-top

      // Map uf ∈ [0, 1]:
      //   [0.00, 0.08] = left rolled inner lip tucking behind opening
      //   [0.08, 0.92] = main outer pouch face (uSigned ∈ [-1, +1])
      //   [0.92, 1.00] = right rolled inner lip tucking behind opening
      let uSigned;
      let lipReturn = 0; // 0 = outer surface, 1 = tucked inside hand opening
      if (uf < 0.08) {
        const p = uf / 0.08; // 0 (inside) → 1 (lip edge)
        uSigned = -1.0 + (1 - p) * 0.06;
        lipReturn = 1 - p;
      } else if (uf > 0.92) {
        const p = (uf - 0.92) / 0.08; // 0 (lip edge) → 1 (inside)
        uSigned = 1.0 - p * 0.06;
        lipReturn = p;
      } else {
        uSigned = ((uf - 0.08) / 0.84) * 2 - 1;
      }

      const vTorso = lerp(vTorsoMin, vTorsoMax, vf);
      const hw = pocketHalfWidth(vf);
      const xTarget = uSigned * hw;
      const { pt, nrm } = sampleFrontTorsoAtX(xTarget, vTorso);

      // Hand-entry zone along the slanted side edges (v ∈ [0.22, 0.95])
      const openingFactor = smoothstep(0.16, 0.34, vf) * (1 - smoothstep(0.90, 1.0, vf));
      const edgeProximity = smoothstep(0.68, 1.0, Math.abs(uSigned));

      // Sewn top & bottom borders taper smoothly flush into the torso surface
      const vertEnvelope = Math.sin(clamp(vf, 0, 1) * Math.PI);
      const horizFullness = 0.62 + 0.38 * Math.cos(uSigned * Math.PI * 0.5);

      // Main 3D puff volume + raised lip ridge along the angled hand openings
      const bellyPuff = 0.036 * Math.pow(vertEnvelope, 0.62) * horizFullness;
      const openingLift = 0.022 * openingFactor * edgeProximity;
      const seamSink = -0.003 * (1 - smoothstep(0.0, 0.06, vf) * (1 - smoothstep(0.94, 1.0, vf)));

      let offset = bellyPuff + openingLift + seamSink;

      // On the hand-entry lip return, curl cleanly inward toward the dark cavity
      if (lipReturn > 0) {
        const rollBack = lipReturn * (0.024 * openingFactor + 0.016 * (1 - openingFactor));
        offset = Math.max(0.002, offset - rollBack);
      }

      return {
        x: pt.x + nrm.nx * offset,
        y: pt.y + nrm.ny * offset,
        z: pt.z + nrm.nz * offset,
        u: clamp(0.5 + uSigned * 0.45, 0.01, 0.99),
        v: vf,
      };
    },
    { flipWinding: false }
  );

  const pouchMesh = new THREE.Mesh(pouchGeo, pocketMat);
  pouchMesh.name = 'Hoodie_KangarooPocket';
  pouchMesh.castShadow = true;
  pouchMesh.receiveShadow = true;
  group.add(pouchMesh);

  // --- 2. Recessed Shadowed Interior Backing (Gives True 3D Depth Inside Hand Openings) ---
  const interiorGeo = buildParametricGrid(
    THREE,
    cfg.pocketInnerNu,
    cfg.pocketInnerNv,
    (i, j, nU, nV) => {
      const uSigned = (i / nU) * 2 - 1;
      const vf = lerp(0.06, 0.95, j / nV);
      const vTorso = lerp(vTorsoMin, vTorsoMax, vf);
      const hw = pocketHalfWidth(vf) * 0.95;
      const { pt, nrm } = sampleFrontTorsoAtX(uSigned * hw, vTorso);
      const offset = 0.0055;
      return {
        x: pt.x + nrm.nx * offset,
        y: pt.y + nrm.ny * offset,
        z: pt.z + nrm.nz * offset,
        u: i / nU,
        v: j / nV,
      };
    },
    { flipWinding: false }
  );

  const interiorMesh = new THREE.Mesh(interiorGeo, interiorMat);
  interiorMesh.name = 'Hoodie_KangarooPocketInterior';
  interiorMesh.receiveShadow = true;
  group.add(interiorMesh);

  // --- 3. Sculpted Top-Stitched Pocket Seam & Entry Hem Trims (Studio HD only) ---
  if (cfg.includeStitches) {
    function makePocketStitch(pts, name, radius = 0.0028) {
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, 24, radius, 6, false);
      const mesh = new THREE.Mesh(geo, stitchMat);
      mesh.name = name;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      return mesh;
    }

    // Top horizontal stitch bar
    const topPts = [];
    for (let k = 0; k <= 12; k++) {
      const uSigned = (k / 12) * 2 - 1;
      const hw = pocketHalfWidth(0.95);
      const { pt, nrm } = sampleFrontTorsoAtX(uSigned * hw * 0.98, lerp(vTorsoMin, vTorsoMax, 0.95));
      topPts.push(new THREE.Vector3(pt.x + nrm.nx * 0.011, pt.y + nrm.ny * 0.011, pt.z + nrm.nz * 0.011));
    }
    group.add(makePocketStitch(topPts, 'Hoodie_PocketStitch_Top'));

    // Angled left & right pocket entry binding ribs
    for (const side of [-1, 1]) {
      const entryPts = [];
      for (let k = 0; k <= 14; k++) {
        const vf = lerp(0.18, 0.95, k / 14);
        const hw = pocketHalfWidth(vf) * 0.975;
        const vTorso = lerp(vTorsoMin, vTorsoMax, vf);
        const { pt, nrm } = sampleFrontTorsoAtX(side * hw, vTorso);
        const openF = smoothstep(0.16, 0.34, vf) * (1 - smoothstep(0.90, 1.0, vf));
        const vertEnv = Math.sin(vf * Math.PI);
        const off = 0.036 * Math.pow(vertEnv, 0.62) * 0.62 + 0.022 * openF + 0.0018;
        entryPts.push(new THREE.Vector3(pt.x + nrm.nx * off, pt.y + nrm.ny * off, pt.z + nrm.nz * off));
      }
      group.add(
        makePocketStitch(entryPts, side < 0 ? 'Hoodie_PocketBind_R' : 'Hoodie_PocketBind_L', 0.0036)
      );
    }
  }

  return group;
}

// ---------------------------------------------------------------------------
// Hoodless Ribbed Collars (Crewneck Rib Collar & Stand Bomber Collar)
// ---------------------------------------------------------------------------

/**
 * Builds a sculpted 3D ribbed collar for hoodless silhouettes:
 *   - style = 'crewneck': Classic thick rolled crewneck sweatshirt collar
 *   - style = 'bomber':   Taller sculpted stand-up bomber / varsity rib collar
 *                         with a sleek front throat taper meeting the center zipper!
 */
function buildRibCollarMesh(THREE, style, ribMat, cfg) {
  const isBomber = style === 'bomber';
  const nu = isBomber ? cfg.bomberCollarNu : cfg.ribCollarNu;
  const nv = isBomber ? cfg.bomberCollarNv : cfg.ribCollarNv;
  const ribCount = cfg.ribCollarFlutes;

  const collarGeo = buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const theta = (1 - uf) * Math.PI * 2; // Decreasing θ -> outward winding
      const vf = j / nV; // 0 = outer torso seam → ~0.58 = rolled top crest → 1.0 = inner neck drop

      const sinT = Math.sin(theta);
      const frontScoop = Math.pow(Math.max(0, sinT), 1.6);
      const backLift = Math.pow(Math.max(0, -sinT), 1.3);

      // Torso collar rim height at this angle
      const baseY = 1.668 - 0.066 * frontScoop;

      let collarRise, outerScale, innerScale, topFlare;
      if (isBomber) {
        // Stand bomber collar: structured tall rib at sides/back (peaks y ≈ 1.722 with sporty open radius)
        // clearing the Roblox head bevel cleanly (>= 0.024) while tapering down to the front zipper stop
        collarRise = 0.048 + 0.006 * backLift - 0.016 * frontScoop;
        outerScale = 1.135;
        innerScale = 0.905;
        topFlare = 0.058 * (1 - 0.35 * frontScoop);
      } else {
        // Crewneck collar: cozy rolled knit rib band hugging the clavicle & nape cleanly
        collarRise = 0.034 + 0.005 * backLift - 0.004 * frontScoop;
        outerScale = 1.055;
        innerScale = 0.865;
        topFlare = 0.014;
      }

      const topY = baseY + collarRise;
      const crestV = 0.56;
      let y, radScale, fluteAmp;

      if (vf <= crestV) {
        const p = vf / crestV; // 0 (base on torso) → 1 (top rim crest)
        const ang = p * Math.PI * 0.5;
        y = lerp(baseY - 0.014, topY, Math.sin(ang));
        radScale = lerp(outerScale, outerScale - 0.045 + topFlare, p) + Math.sin(p * Math.PI) * 0.022;
        fluteAmp = ribCount > 0 ? 0.0026 * Math.sin(p * Math.PI * 0.92) : 0;
      } else {
        const p = (vf - crestV) / (1 - crestV); // 0 (top crest) → 1 (tucked inner return)
        const ang = p * Math.PI * 0.5;
        y = lerp(topY, baseY - 0.026, 1 - Math.cos(ang));
        radScale = lerp(outerScale - 0.045 + topFlare, innerScale, smoothstep(0, 1, p));
        fluteAmp = ribCount > 0 ? 0.0012 * (1 - p) : 0;
      }

      const se = superellipse(theta, 0.186 * radScale, 0.175 * radScale, 2.08);
      const flute = ribCount > 0 ? Math.cos(theta * ribCount) * fluteAmp : 0;
      const rLen = Math.hypot(se.x, se.z) || 1;

      return {
        x: se.x + (se.x / rLen) * flute,
        y,
        z: se.z + (se.z / rLen) * flute,
        u: uf * 2.0,
        v: vf,
      };
    },
    { flipWinding: false }
  );

  const mesh = new THREE.Mesh(collarGeo, ribMat);
  mesh.name = isBomber ? 'Hoodie_BomberCollar' : 'Hoodie_CrewneckCollar';
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// ---------------------------------------------------------------------------
// Split Left & Right Jacket Front Pockets (Clear of Center Metallic Zipper)
// ---------------------------------------------------------------------------

function buildSplitPocketsGroup(THREE, pocketMat, interiorMat, stitchMat, cfg) {
  const group = new THREE.Group();
  group.name = 'Hoodie_SplitPocketsGroup';

  const vTorsoMin = 0.028; // y ≈ 0.976 (flush above waist rib)
  const vTorsoMax = 0.325; // y ≈ 1.206 (leaves upper chest graphic zone clear)
  const xInner = 0.052;    // Clean 0.034 breathing gap outside center zipper tape (x = ±0.018)

  function outerXAtV(vf) {
    const slant = smoothstep(0.20, 0.96, vf);
    return lerp(0.274, 0.188, slant);
  }

  for (const side of [-1, 1]) {
    const suffix = side > 0 ? 'L' : 'R';
    const nu = cfg.splitPocketNu;
    const nv = cfg.splitPocketNv;

    // 1. Conformal sculpted split pocket shell with rolled outer hand-entry lip
    const pouchGeo = buildParametricGrid(
      THREE,
      nu,
      nv,
      (i, j, nU, nV) => {
        const uf = i / nU; // 0 = left edge of this pocket, 1 = right edge
        const vf = j / nV; // 0 = bottom, 1 = top

        // Normalize local coordinate uFromInner ∈ [0, 1]: 0 = sewn inner edge near zipper, 1 = outer hand-entry lip!
        const uFromInner = side > 0 ? uf : 1 - uf;
        const vTorso = lerp(vTorsoMin, vTorsoMax, vf);
        const xOut = outerXAtV(vf);

        let uPos = uFromInner;
        let lipReturn = 0;
        if (uFromInner > 0.86) {
          const p = (uFromInner - 0.86) / 0.14;
          uPos = 1.0 - p * 0.05;
          lipReturn = p;
        } else {
          uPos = uFromInner / 0.86;
        }

        const xAbs = lerp(xInner, xOut, uPos);
        const { pt, nrm } = sampleFrontTorsoAtX(side * xAbs, vTorso);

        const openingF = smoothstep(0.16, 0.34, vf) * (1 - smoothstep(0.90, 1.0, vf));
        const vertEnv = Math.sin(clamp(vf, 0, 1) * Math.PI);
        const innerFade = smoothstep(0.0, 0.18, uPos);
        const outerEdge = smoothstep(0.65, 1.0, uPos);

        const bellyPuff = 0.028 * Math.pow(vertEnv, 0.65) * innerFade * (0.72 + 0.28 * Math.sin(uPos * Math.PI));
        const openingLift = 0.018 * openingF * outerEdge;
        const seamSink = -0.0025 * (1 - innerFade * smoothstep(0.0, 0.08, vf) * (1 - smoothstep(0.92, 1.0, vf)));

        let offset = bellyPuff + openingLift + seamSink;
        if (lipReturn > 0) {
          offset = Math.max(0.002, offset - lipReturn * (0.020 * openingF + 0.012 * (1 - openingF)));
        }

        return {
          x: pt.x + nrm.nx * offset,
          y: pt.y + nrm.ny * offset,
          z: pt.z + nrm.nz * offset,
          u: uf,
          v: vf,
        };
      },
      { flipWinding: false }
    );

    const pouchMesh = new THREE.Mesh(pouchGeo, pocketMat);
    pouchMesh.name = `Hoodie_SplitPocket_${suffix}`;
    pouchMesh.castShadow = true;
    pouchMesh.receiveShadow = true;
    group.add(pouchMesh);

    // 2. Recessed shadow interior backing inside slanted hand opening
    const innerGeo = buildParametricGrid(
      THREE,
      cfg.splitPocketInnerNu,
      cfg.splitPocketInnerNv,
      (i, j, nU, nV) => {
        const uf = i / nU;
        const vf = lerp(0.08, 0.94, j / nV);
        const uFromInner = side > 0 ? uf : 1 - uf;
        const xAbs = lerp(xInner + 0.008, outerXAtV(vf) * 0.96, uFromInner);
        const { pt, nrm } = sampleFrontTorsoAtX(side * xAbs, lerp(vTorsoMin, vTorsoMax, vf));
        const off = 0.0045;
        return {
          x: pt.x + nrm.nx * off,
          y: pt.y + nrm.ny * off,
          z: pt.z + nrm.nz * off,
          u: uf,
          v: vf,
        };
      },
      { flipWinding: false }
    );

    const innerMesh = new THREE.Mesh(innerGeo, interiorMat);
    innerMesh.name = `Hoodie_SplitPocketInterior_${suffix}`;
    innerMesh.receiveShadow = true;
    group.add(innerMesh);

    // 3. Optional Studio HD slanted pocket welt binding stitch
    if (cfg.includeStitches) {
      const bindPts = [];
      for (let k = 0; k <= 12; k++) {
        const vf = lerp(0.18, 0.95, k / 12);
        const xAbs = outerXAtV(vf) * 0.98;
        const { pt, nrm } = sampleFrontTorsoAtX(side * xAbs, lerp(vTorsoMin, vTorsoMax, vf));
        const openF = smoothstep(0.16, 0.34, vf) * (1 - smoothstep(0.90, 1.0, vf));
        const off = 0.024 * Math.pow(Math.sin(vf * Math.PI), 0.65) + 0.018 * openF + 0.002;
        bindPts.push(new THREE.Vector3(pt.x + nrm.nx * off, pt.y + nrm.ny * off, pt.z + nrm.nz * off));
      }
      const bindMesh = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bindPts), 18, 0.0034, 6, false),
        stitchMat
      );
      bindMesh.name = `Hoodie_SplitPocketBind_${suffix}`;
      bindMesh.receiveShadow = true;
      group.add(bindMesh);
    }
  }

  return group;
}

// ---------------------------------------------------------------------------
// Center Front 3D Metallic Zipper Placket, Teeth Track & Pull Tab (Jackets)
// ---------------------------------------------------------------------------

/**
 * Samples the exact front midline (x = 0, θ = π/2) seamlessly across BOTH the
 * waist rib (y = 0.864..0.960) and the torso front shell (y = 0.960..1.604)
 * up into the front collar throat so the 3D zipper hugs every curve cleanly.
 */
function sampleFrontMidline(vf, topY) {
  const yBot = 0.864;
  const yJoin = 0.964;
  const yTorsoTop = 1.604;
  const y = lerp(yBot, topY, clamp(vf, 0, 1));

  if (y < yJoin) {
    // Waist rib front midline (θ = π/2): smoothly transitions z from 0.248 -> 0.270
    const p = clamp((y - yBot) / (yJoin - yBot), 0, 1);
    const z = lerp(0.249, 0.271, smoothstep(0, 1, p)) + Math.sin(p * Math.PI) * 0.003;
    return { x: 0, y, z, nx: 0, ny: -0.18, nz: 0.984 };
  }

  if (y <= yTorsoTop) {
    // Exact inverse lookup on evalTorsoSurface(π/2, v) so zipper sits flush on chest & blouse!
    let lo = 0.0;
    let hi = 1.0;
    for (let iter = 0; iter < 12; iter++) {
      const mid = 0.5 * (lo + hi);
      const pt = evalTorsoSurface(Math.PI * 0.5, mid);
      if (pt.y < y) lo = mid;
      else hi = mid;
    }
    const vBest = 0.5 * (lo + hi);
    const pt = evalTorsoSurface(Math.PI * 0.5, vBest);
    const nrm = finiteDiffNormal(evalTorsoSurface, Math.PI * 0.5, clamp(vBest, 0.01, 0.98), 0.0025, 0.0025, true);
    return { x: 0, y: pt.y, z: pt.z, nx: nrm.nx, ny: nrm.ny, nz: nrm.nz };
  }

  // Slight extension up front throat of stand bomber collar (y = 1.604..1.642)
  const p = clamp((y - yTorsoTop) / Math.max(0.01, topY - yTorsoTop), 0, 1);
  const topPt = evalTorsoSurface(Math.PI * 0.5, 1.0);
  return {
    x: 0,
    y,
    z: lerp(topPt.z + 0.006, topPt.z + 0.012, p),
    nx: 0,
    ny: 0.12,
    nz: 0.993,
  };
}

function buildZipperGroup(THREE, tapeMat, metalMat, isBomber, cfg) {
  const group = new THREE.Group();
  group.name = 'Hoodie_ZipperGroup';

  const topY = isBomber ? 1.638 : 1.602;

  // --- 1. Sculpted Fabric Zipper Tape / Placket Backing ---
  const tapeHalfW = 0.0185;
  const tapeGeo = buildParametricGrid(
    THREE,
    cfg.zipperTapeNu,
    cfg.zipperTapeNv,
    (i, j, nU, nV) => {
      const uf = i / nU; // 0 (-X left) -> 1 (+X right)
      const vf = j / nV; // 0 (waist bottom) -> 1 (throat collar)
      const uSigned = uf * 2 - 1;
      const mid = sampleFrontMidline(vf, topY);
      // Center rises +0.0055 out of torso; outer tape borders bevel smoothly into fabric
      const edgeTaper = 1 - Math.pow(Math.abs(uSigned), 3.0);
      const off = lerp(-0.0015, 0.0055, edgeTaper);
      return {
        x: uSigned * tapeHalfW,
        y: mid.y + mid.ny * off,
        z: mid.z + mid.nz * off,
        u: uf * 0.35,
        v: vf * 2.0,
      };
    },
    { flipWinding: false }
  );

  const tapeMesh = new THREE.Mesh(tapeGeo, tapeMat);
  tapeMesh.name = 'Hoodie_ZipperTape';
  tapeMesh.castShadow = true;
  tapeMesh.receiveShadow = true;
  group.add(tapeMesh);

  // --- 2. 3D Metallic Zipper Teeth Track ---
  const trackHalfW = 0.0068;
  const trackGeo = buildParametricGrid(
    THREE,
    cfg.zipperTrackNu,
    cfg.zipperTrackNv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const vf = j / nV;
      const uSigned = uf * 2 - 1;
      const mid = sampleFrontMidline(lerp(0.012, 0.992, vf), topY);
      const crown = Math.cos(uSigned * Math.PI * 0.5);
      const toothRidge = cfg.zipperTeethWave
        ? Math.sin(vf * Math.PI * 56.0 + (uSigned > 0 ? 0.8 : -0.8)) * 0.0016 * crown
        : 0;
      const off = 0.0052 + 0.0064 * crown + toothRidge;
      return {
        x: uSigned * trackHalfW,
        y: mid.y + mid.ny * off,
        z: mid.z + mid.nz * off,
        u: uf,
        v: vf,
      };
    },
    { flipWinding: false }
  );

  const trackMesh = new THREE.Mesh(trackGeo, metalMat);
  trackMesh.name = 'Hoodie_ZipperTrack';
  trackMesh.castShadow = true;
  trackMesh.receiveShadow = true;
  group.add(trackMesh);

  // --- 3. Sculpted Metallic Zipper Slider Carriage & Dangling Pull Tab ---
  const sliderV = isBomber ? 0.935 : 0.915;
  const sliderPt = sampleFrontMidline(sliderV, topY);
  const seg = cfg.zipperBoxSegs;

  const sliderMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.020, 0.024, 0.014, seg, seg, seg),
    metalMat
  );
  sliderMesh.name = 'Hoodie_ZipperSlider';
  sliderMesh.position.set(
    0,
    sliderPt.y + sliderPt.ny * 0.013,
    sliderPt.z + sliderPt.nz * 0.013
  );
  sliderMesh.castShadow = true;
  sliderMesh.receiveShadow = true;
  group.add(sliderMesh);

  const pullTabMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.013, 0.044, 0.0055, seg, seg, seg),
    metalMat
  );
  pullTabMesh.name = 'Hoodie_ZipperPullTab';
  pullTabMesh.position.set(
    0,
    sliderPt.y - 0.028 + sliderPt.ny * 0.018,
    sliderPt.z + 0.008 + sliderPt.nz * 0.018
  );
  pullTabMesh.rotation.x = -0.18; // Slight natural gravity hang away from chest
  pullTabMesh.castShadow = true;
  pullTabMesh.receiveShadow = true;
  group.add(pullTabMesh);

  return group;
}

// ---------------------------------------------------------------------------
// Anime Full-Length Flared A-Line Cloak / Hooded Trench Coat Builders
// ---------------------------------------------------------------------------

/**
 * Evaluates a point on the full-length A-line anime cloak coat shell:
 *   v = 0.00 -> flared mid-calf bottom hem (y = 0.240, a = 0.545, b = 0.365)
 *   v = 0.44 -> tailored waist (y = 0.955, a = 0.445, b = 0.278)
 *   v = 0.85 -> structured shoulder line (y = 1.540, a = 0.482, b = 0.282)
 *   v = 1.00 -> collar neck opening (a = 0.184, b = 0.172, y = 1.604..1.672)
 */
export function evalCloakBodySurface(theta, v) {
  const vClamped = clamp(v, 0, 1);
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);

  // Upper torso & shoulder rollover match evalTorsoSurface identically so sleeves merge seamlessly!
  if (vClamped >= 0.44) {
    const vUpper = (vClamped - 0.44) / 0.56; // 0 (waist 0.955) -> 1 (collar 1.672)
    // Remap smooth waist without bloused hem pillow
    let a, b, n, y;
    if (vUpper <= 0.76) {
      const p = vUpper / 0.76;
      a = lerp(0.445, 0.482, smoothstep(0, 1, p));
      b = lerp(0.278, 0.282, smoothstep(0, 1, p));
      n = 2.66;
      y = 0.955 + p * 0.585; // 0.955 -> 1.540
    } else {
      const p = (vUpper - 0.76) / 0.24;
      const ang = p * Math.PI * 0.5;
      a = lerp(0.184, 0.482, Math.pow(Math.cos(ang), 0.72));
      b = lerp(0.172, 0.282, Math.pow(Math.cos(ang), 0.82));
      n = lerp(2.66, 2.05, smoothstep(0.15, 0.95, p));
      const frontFactor = Math.pow(Math.max(0, sinT), 1.65);
      const sideDrop = Math.pow(Math.abs(cosT), 2.0) * Math.sin(p * Math.PI) * 0.022;
      const collarHeight = 1.672 - 0.068 * frontFactor;
      y = 1.540 + (collarHeight - 1.540) * Math.sin(ang) - sideDrop;
    }

    const se = superellipse(theta, a, b, n);
    let x = se.x;
    let z = se.z;

    const chestEnv = Math.exp(-Math.pow((vUpper - 0.56) / 0.23, 2));
    const backEnv = Math.exp(-Math.pow((vUpper - 0.60) / 0.23, 2));
    z += 0.014 * Math.pow(Math.max(0, sinT), 2.0) * chestEnv;
    z -= 0.010 * Math.pow(Math.max(0, -sinT), 2.0) * backEnv;

    const shoulderFull = Math.exp(-Math.pow((vUpper - 0.74) / 0.10, 2)) * Math.pow(Math.abs(cosT), 3.0);
    x += Math.sign(x) * shoulderFull * 0.008;
    return { x, y, z };
  }

  // Lower dramatic A-line flared cloak skirt (v: 0.00 -> 0.44, y: 0.240 -> 0.955)
  const skirtT = vClamped / 0.44; // 0 (bottom mid-calf hem) -> 1 (tailored waist)
  const flare = Math.pow(1 - skirtT, 1.28); // Smooth graceful A-line coat flare!
  const a = 0.445 + 0.105 * flare; // 0.550 at hem -> 0.445 at waist (massive leg clearance!)
  const b = 0.278 + 0.092 * flare; // 0.370 at hem -> 0.278 at waist
  const n = lerp(2.38, 2.66, skirtT); // Soft flowing oval drape at hem -> structured torso at waist
  const y = lerp(0.240, 0.955, skirtT);

  const se = superellipse(theta, a, b, n);
  let x = se.x;
  let z = se.z;

  // Gentle organic vertical anime cloak drapery ripples (damped on center front zipper line!)
  const frontFlat = 1 - 0.85 * Math.pow(Math.max(0, sinT), 6.0);
  const pleatWave =
    (Math.cos(theta * 6.0) * 0.0115 + Math.sin(theta * 4.0 + 0.4) * 0.0045) *
    Math.pow(1 - skirtT, 1.35) *
    frontFlat;
  const rLen = Math.hypot(x, z) || 1;
  x += (x / rLen) * pleatWave;
  z += (z / rLen) * pleatWave;

  return { x, y, z };
}

/**
 * Builds the full-length 2-group A-line Cloak Body BufferGeometry (Front +Z group 0, Back -Z group 1)
 * with right-side-up non-mirrored UVs spanning y = 0.240..1.668 and shared analytical seam normals.
 */
function buildCloakBodyGeometry(THREE, cfg) {
  const nu = cfg.cloakNu;
  const nv = cfg.cloakNv;
  const halfVerts = (nu + 1) * (nv + 1);
  const totalVerts = halfVerts * 2;

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);

  const aRef = 0.515;
  const yMin = 0.240;
  const yMax = 1.668;
  const epsT = 0.0025;
  const epsV = 0.0020;

  function cloakNormal(theta, v) {
    const vc = clamp(v, epsV, 1 - epsV);
    return finiteDiffNormal(evalCloakBodySurface, theta, vc, epsT, epsV, true);
  }

  let pIdx = 0;
  let nIdx = 0;
  let uvIdx = 0;

  // HALF 0: FRONT PANEL (+Z) — left-to-right (-X -> +X), bottom-to-top (y = 0.24 -> 1.67)
  for (let j = 0; j <= nv; j++) {
    const vParam = j / nv;
    for (let i = 0; i <= nu; i++) {
      const t = i / nu;
      const theta = Math.PI * (1 - t);
      const pt = evalCloakBodySurface(theta, vParam);
      const nrm = cloakNormal(theta, vParam);

      positions[pIdx++] = pt.x;
      positions[pIdx++] = pt.y;
      positions[pIdx++] = pt.z;

      normals[nIdx++] = nrm.nx;
      normals[nIdx++] = nrm.ny;
      normals[nIdx++] = nrm.nz;

      const u = clamp(0.5 + 0.38 * (pt.x / aRef) + 0.12 * (2 * t - 1), 0.001, 0.999);
      const vUv = clamp((pt.y - yMin) / (yMax - yMin), 0.001, 0.999);
      uvs[uvIdx++] = u;
      uvs[uvIdx++] = vUv;
    }
  }

  // HALF 1: BACK PANEL (-Z) — left-to-right when viewed from -Z (+X -> -X), bottom-to-top
  for (let j = 0; j <= nv; j++) {
    const vParam = j / nv;
    for (let i = 0; i <= nu; i++) {
      const t = i / nu;
      const theta = Math.PI * (2 - t);
      const pt = evalCloakBodySurface(theta, vParam);
      const nrm = cloakNormal(theta, vParam);

      positions[pIdx++] = pt.x;
      positions[pIdx++] = pt.y;
      positions[pIdx++] = pt.z;

      normals[nIdx++] = nrm.nx;
      normals[nIdx++] = nrm.ny;
      normals[nIdx++] = nrm.nz;

      const u = clamp(0.5 - 0.38 * (pt.x / aRef) + 0.12 * (2 * t - 1), 0.001, 0.999);
      const vUv = clamp((pt.y - yMin) / (yMax - yMin), 0.001, 0.999);
      uvs[uvIdx++] = u;
      uvs[uvIdx++] = vUv;
    }
  }

  const indices = [];
  const stride = nu + 1;
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * stride + i;
      const b = a + 1;
      const c = (j + 1) * stride + i;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }
  const frontCount = indices.length;

  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = halfVerts + j * stride + i;
      const b = a + 1;
      const c = halfVerts + (j + 1) * stride + i;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }
  const backCount = indices.length - frontCount;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.addGroup(0, frontCount, 0);
  geo.addGroup(frontCount, backCount, 1);
  return geo;
}

/**
 * Builds the folded contrasting inner skirt hem lining lip ascending inside the lower cloak
 * (y = 0.240 -> 0.415) so looking from low angles reveals rich contrasting lining fabric!
 */
function buildCloakHemLiningGeometry(THREE, cfg) {
  const nu = cfg.cloakHemNu;
  const nv = cfg.cloakHemNv;
  return buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const theta = (1 - uf) * Math.PI * 2;
      const vf = j / nV; // 0 = rolled outer bottom hem lip -> 1 = inner skirt lining wall ascending
      const vBody = lerp(0.0, 0.11, vf);
      const pt = evalCloakBodySurface(theta, vBody);
      // Roll smoothly inward by 0.018 at hem and tuck cleanly 0.022 inside outer coat wall
      const inset = lerp(0.004, 0.024, Math.sin(vf * Math.PI * 0.5));
      const r = Math.hypot(pt.x, pt.z) || 1;
      const yDip = vf === 0 ? -0.004 : 0;
      return {
        x: pt.x - (pt.x / r) * inset,
        y: pt.y + yDip,
        z: pt.z - (pt.z / r) * inset,
        u: uf * 2.0,
        v: vf,
      };
    },
    { flipWinding: true } // Inward-facing contrasting inner skirt lining
  );
}

/**
 * Builds wide open flared anime cloak sleeves (NO tight ribbed cuffs!) with a contrasting
 * rolled inner sleeve cuff lining rim around the R15 wrists/hands.
 */
function buildCloakSleeveAssembly(THREE, side, sleeveMat, liningMat, cfg) {
  const isLeft = side > 0;
  const suffix = isLeft ? 'L' : 'R';
  const group = new THREE.Group();
  group.name = `Hoodie_SleeveAssembly_${suffix}`;

  // Anchored cleanly inside torso shoulder (same smooth monotonic rollover as hoodie!)
  // extending down to wide open anime bell cuff at wrist level (y ≈ 0.826)
  const controlPts = [
    new THREE.Vector3(side * 0.305, 1.452, -0.008),
    new THREE.Vector3(side * 0.415, 1.444, -0.008),
    new THREE.Vector3(side * 0.500, 1.390, -0.011),
    new THREE.Vector3(side * 0.562, 1.272, -0.016),
    new THREE.Vector3(side * 0.598, 1.138, -0.018),
    new THREE.Vector3(side * 0.628, 0.968, 0.014),
    new THREE.Vector3(side * 0.644, 0.828, 0.036),
  ];

  const sleeveCurve = new THREE.CatmullRomCurve3(controlPts, false, 'catmullrom', 0.5);
  const nv = cfg.cloakSleeveNv;
  const nu = cfg.cloakSleeveNu;
  const frames = computeSleeveFrames(THREE, sleeveCurve, nv);
  const phiOffset = side > 0 ? Math.PI : 0;

  const sleeveGeo = buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const t = j / nV; // 0 = closed inner shoulder cap, 1 = wide flared open sleeve mouth
      const phi = uf * Math.PI * 2 + phiOffset;
      const frame = frames[j];

      let rLat, rFB;
      if (t < 0.06) {
        const p = t / 0.06;
        const capScale = Math.max(0.015, Math.sin(p * Math.PI * 0.5));
        rLat = 0.114 * capScale;
        rFB = 0.128 * capScale;
      } else if (t < 0.30) {
        const p = (t - 0.06) / 0.24;
        rLat = lerp(0.114, 0.148, smoothstep(0, 1, p));
        rFB = lerp(0.128, 0.158, smoothstep(0, 1, p));
      } else if (t < 0.68) {
        const p = (t - 0.30) / 0.38;
        rLat = lerp(0.148, 0.152, p);
        rFB = lerp(0.158, 0.158, p);
      } else {
        // Dramatic wide open anime bell sleeve flare toward wrist!
        const p = (t - 0.68) / 0.32;
        const ease = smoothstep(0, 1, p);
        rLat = lerp(0.152, 0.172, ease);
        rFB = lerp(0.158, 0.176, ease);
      }

      const se = superellipse(phi, rLat, rFB, 2.25);
      const elbowEnv = Math.exp(-Math.pow((t - 0.52) / 0.12, 2));
      const elbowFold = Math.sin((t - 0.52) * 36.0) * 0.0036 * elbowEnv * (0.35 + 0.65 * Math.max(0, Math.sin(phi)));
      const radLen = Math.hypot(se.x, se.z) || 1;
      const dN = se.x + (se.x / radLen) * elbowFold;
      const dB = se.z + (se.z / radLen) * elbowFold;

      return {
        x: frame.point.x + frame.N.x * dN + frame.B.x * dB,
        y: frame.point.y + frame.N.y * dN + frame.B.y * dB,
        z: frame.point.z + frame.N.z * dN + frame.B.z * dB,
        u: 1 - uf, // Non-mirrored left-to-right on outer arm
        v: 1 - t,  // Right-side up shoulder -> wrist
      };
    },
    { flipWinding: false }
  );

  const sleeveMesh = new THREE.Mesh(sleeveGeo, sleeveMat);
  sleeveMesh.name = `Hoodie_Sleeve_${suffix}`;
  sleeveMesh.castShadow = true;
  sleeveMesh.receiveShadow = true;
  sleeveMesh.userData.stickerZone = isLeft ? 'leftSleeve' : 'rightSleeve';
  sleeveGeo.computeBoundingBox();
  sleeveGeo.computeBoundingSphere();
  group.add(sleeveMesh);

  // Contrasting rolled open cuff lining rim ascending inside the wide bell sleeve mouth
  const endFrame = frames[frames.length - 1];
  const linNv = cfg.cloakCuffLiningNv;
  const linGeo = buildParametricGrid(
    THREE,
    nu,
    linNv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const vf = j / nV; // 0 = outer bell edge -> 0.35 = rolled rim -> 1.0 = inner sleeve lining up forearm
      const phi = uf * Math.PI * 2 + phiOffset;
      let dist, rLat, rFB;
      if (vf <= 0.35) {
        const p = vf / 0.35;
        const ang = p * Math.PI * 0.5;
        dist = 0.008 * Math.sin(ang);
        rLat = lerp(0.172, 0.156, 1 - Math.cos(ang));
        rFB = lerp(0.176, 0.160, 1 - Math.cos(ang));
      } else {
        const p = (vf - 0.35) / 0.65;
        dist = lerp(0.008, -0.145, p);
        rLat = lerp(0.156, 0.132, p);
        rFB = lerp(0.160, 0.136, p);
      }
      const se = superellipse(phi, rLat, rFB, 2.25);
      return {
        x: endFrame.point.x + endFrame.T.x * dist + endFrame.N.x * se.x + endFrame.B.x * se.z,
        y: endFrame.point.y + endFrame.T.y * dist + endFrame.N.y * se.x + endFrame.B.y * se.z,
        z: endFrame.point.z + endFrame.T.z * dist + endFrame.N.z * se.x + endFrame.B.z * se.z,
        u: uf,
        v: vf,
      };
    },
    { flipWinding: false }
  );

  const linMesh = new THREE.Mesh(linGeo, liningMat);
  linMesh.name = `Hoodie_SleeveLining_${suffix}`;
  linMesh.castShadow = true;
  linMesh.receiveShadow = true;
  group.add(linMesh);

  return {
    group,
    wristAnchor: {
      origin: endFrame.point.clone(),
      T: endFrame.T.clone(),
      N: endFrame.N.clone(),
      B: endFrame.B.clone(),
      side,
    },
  };
}

/**
 * Builds the full-length center-front contrasting trim placket (liningMat) + metallic
 * zipper teeth track & slider/pull running from bottom hem (y = 0.252) up to throat collar!
 */
function buildCloakZipperGroup(THREE, trimMat, metalMat, isHighCollar, cfg) {
  const group = new THREE.Group();
  group.name = 'Hoodie_ZipperGroup';

  const topY = isHighCollar ? 1.652 : 1.606;
  const yBot = 0.252;
  const yTorsoTop = 1.604;

  function sampleCloakMidline(vf) {
    const y = lerp(yBot, topY, clamp(vf, 0, 1));
    if (y <= yTorsoTop) {
      let lo = 0.0;
      let hi = 1.0;
      for (let iter = 0; iter < 14; iter++) {
        const mid = 0.5 * (lo + hi);
        const pt = evalCloakBodySurface(Math.PI * 0.5, mid);
        if (pt.y < y) lo = mid;
        else hi = mid;
      }
      const vBest = 0.5 * (lo + hi);
      const pt = evalCloakBodySurface(Math.PI * 0.5, vBest);
      const nrm = finiteDiffNormal(evalCloakBodySurface, Math.PI * 0.5, clamp(vBest, 0.008, 0.99), 0.0025, 0.002, true);
      return { x: 0, y: pt.y, z: pt.z, nx: nrm.nx, ny: nrm.ny, nz: nrm.nz };
    }
    const p = clamp((y - yTorsoTop) / Math.max(0.01, topY - yTorsoTop), 0, 1);
    const topPt = evalCloakBodySurface(Math.PI * 0.5, 1.0);
    return {
      x: 0,
      y,
      z: lerp(topPt.z + 0.008, topPt.z + 0.022, p),
      nx: 0,
      ny: 0.14,
      nz: 0.990,
    };
  }

  // 1. Sleek Full-Length Contrasting Vertical Front Placket Trim (uses liningMat!)
  const trimHalfW = 0.022;
  const tapeGeo = buildParametricGrid(
    THREE,
    cfg.zipperTapeNu,
    cfg.cloakZipTapeNv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const vf = j / nV;
      const uSigned = uf * 2 - 1;
      const mid = sampleCloakMidline(vf);
      const edgeTaper = 1 - Math.pow(Math.abs(uSigned), 3.0);
      const off = lerp(-0.0015, 0.0062, edgeTaper);
      return {
        x: uSigned * trimHalfW,
        y: mid.y + mid.ny * off,
        z: mid.z + mid.nz * off,
        u: uf * 0.35,
        v: vf * 3.0,
      };
    },
    { flipWinding: false }
  );

  const tapeMesh = new THREE.Mesh(tapeGeo, trimMat);
  tapeMesh.name = 'Hoodie_ZipperTape';
  tapeMesh.castShadow = true;
  tapeMesh.receiveShadow = true;
  group.add(tapeMesh);

  // 2. Full-Length 3D Brushed Metallic Zipper Teeth Track
  const trackHalfW = 0.0066;
  const trackGeo = buildParametricGrid(
    THREE,
    cfg.zipperTrackNu,
    cfg.cloakZipTrackNv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const vf = j / nV;
      const uSigned = uf * 2 - 1;
      const mid = sampleCloakMidline(lerp(0.008, 0.992, vf));
      const crown = Math.cos(uSigned * Math.PI * 0.5);
      const toothRidge = cfg.zipperTeethWave
        ? Math.sin(vf * Math.PI * 92.0 + (uSigned > 0 ? 0.8 : -0.8)) * 0.0016 * crown
        : 0;
      const off = 0.0058 + 0.0062 * crown + toothRidge;
      return {
        x: uSigned * trackHalfW,
        y: mid.y + mid.ny * off,
        z: mid.z + mid.nz * off,
        u: uf,
        v: vf,
      };
    },
    { flipWinding: false }
  );

  const trackMesh = new THREE.Mesh(trackGeo, metalMat);
  trackMesh.name = 'Hoodie_ZipperTrack';
  trackMesh.castShadow = true;
  trackMesh.receiveShadow = true;
  group.add(trackMesh);

  // 3. Metallic Zipper Slider Carriage & Dangling Pull Tab near upper throat
  const sliderPt = sampleCloakMidline(isHighCollar ? 0.955 : 0.942);
  const seg = cfg.zipperBoxSegs;

  const sliderMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.020, 0.024, 0.014, seg, seg, seg),
    metalMat
  );
  sliderMesh.name = 'Hoodie_ZipperSlider';
  sliderMesh.position.set(
    0,
    sliderPt.y + sliderPt.ny * 0.013,
    sliderPt.z + sliderPt.nz * 0.013
  );
  sliderMesh.castShadow = true;
  sliderMesh.receiveShadow = true;
  group.add(sliderMesh);

  const pullTabMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.013, 0.044, 0.0055, seg, seg, seg),
    metalMat
  );
  pullTabMesh.name = 'Hoodie_ZipperPullTab';
  pullTabMesh.position.set(
    0,
    sliderPt.y - 0.028 + sliderPt.ny * 0.018,
    sliderPt.z + 0.008 + sliderPt.nz * 0.018
  );
  pullTabMesh.rotation.x = -0.18;
  pullTabMesh.castShadow = true;
  pullTabMesh.receiveShadow = true;
  group.add(pullTabMesh);

  return group;
}

/**
 * Builds a dramatic tall sculpted anime High Stand Collar (y = 1.61..1.845) for 'cloak':
 *   - Outer wall: bodyMat
 *   - Inner wall + visible upper lip: contrasting liningMat
 *   - Open V-notch dip right at the front center (+Z) above the zipper
 *   - Generous flared radius (a_inner ≈ 0.262, b_inner ≈ 0.252) clearing Roblox head (r = 0.210) cleanly!
 */
function buildHighStandCollarMesh(THREE, bodyMat, liningMat, cfg) {
  const nu = cfg.highCollarNu;
  const nv = cfg.highCollarNv;

  const collarGeo = buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const theta = (1 - uf) * Math.PI * 2;
      const vf = j / nV; // 0 = outer shoulder base -> 0.50 = tall upper rim crest -> 1.0 = inner contrasting wall

      const sinT = Math.sin(theta);
      const frontFactor = Math.pow(Math.max(0, sinT), 1.6);
      // Sleek open center-front V-notch dip above the zipper (+Z)
      const vNotch = Math.pow(Math.max(0, sinT), 5.0);

      const baseY = 1.666 - 0.064 * frontFactor;
      // Peaks tall at y ≈ 1.845 around sides/back, dips cleanly to y ≈ 1.665 at front zipper notch!
      const topY = 1.845 - 0.032 * frontFactor - 0.148 * vNotch;

      const crestV = 0.48;
      let y, a, b;

      if (vf <= crestV) {
        // Outer dramatic flaring stand wall (bodyMat)
        const p = vf / crestV; // 0 (neck base) -> 1 (tall top crest)
        const ease = smoothstep(0, 1, p);
        y = lerp(baseY - 0.016, topY, p);
        a = lerp(0.214, 0.286, ease);
        b = lerp(0.204, 0.274, ease);
      } else if (vf <= 0.62) {
        // Thick plush rolled upper collar lip transitioning from outer wall to inner lining
        const p = (vf - crestV) / (0.62 - crestV);
        const ang = p * Math.PI;
        y = topY + Math.sin(ang) * 0.011;
        a = lerp(0.286, 0.264, p);
        b = lerp(0.274, 0.252, p);
      } else {
        // Contrasting inner lining wall descending smoothly back to the neck collar base
        const p = (vf - 0.62) / (1 - 0.62);
        const ease = smoothstep(0, 1, p);
        y = lerp(topY, baseY - 0.024, p);
        a = lerp(0.264, 0.194, ease);
        b = lerp(0.252, 0.184, ease);
      }

      const se = superellipse(theta, a, b, 2.15);
      return {
        x: se.x,
        y,
        z: se.z,
        u: uf * 2.0,
        v: vf,
      };
    },
    { flipWinding: false }
  );

  // Split right on top crest: outer wall = bodyMat (slot 0), rolled upper lip + inner wall = liningMat (slot 1)!
  const rowStride = nu * 6;
  const splitRow = Math.max(1, Math.min(nv - 1, Math.round(nv * 0.52)));
  collarGeo.clearGroups();
  collarGeo.addGroup(0, splitRow * rowStride, 0);
  collarGeo.addGroup(splitRow * rowStride, (nv - splitRow) * rowStride, 1);

  const mesh = new THREE.Mesh(collarGeo, [bodyMat, liningMat]);
  mesh.name = 'Hoodie_HighCollar';
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// ---------------------------------------------------------------------------
// Dropped-Shoulder Relaxed 3D Sleeves + Sculpted Ribbed Wrist Cuffs
// ---------------------------------------------------------------------------

/**
 * Computes twist-free right-handed parallel-transport frames along a sleeve curve.
 * Returns array of { point, T, N, B } where N × B = T (strictly right-handed).
 */
function computeSleeveFrames(THREE, curve, steps) {
  const frames = [];
  const pts = curve.getPoints(steps);
  let B = new THREE.Vector3(0, 0, 1);

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const T = curve.getTangent(t).normalize();
    // Keep B orthogonal to T without Frenet flips
    B = B.clone().addScaledVector(T, -B.dot(T)).normalize();
    // N = B × T guarantees (N, B, T) is right-handed (N × B = T)
    const N = new THREE.Vector3().crossVectors(B, T).normalize();
    frames.push({ point: pts[i], T, N, B: B.clone() });
  }
  return frames;
}

/**
 * Builds one relaxed dropped-shoulder sleeve + fluted ribbed wrist cuff + shoulder stitch seam.
 * Also returns the exact cuff exit transform so the mannequin hand aligns concentrically with zero gap!
 */
function buildSleeveAssembly(THREE, side, sleeveMat, ribMat, stitchMat, cfg) {
  const isLeft = side > 0;
  const suffix = isLeft ? 'L' : 'R';
  const group = new THREE.Group();
  group.name = `Hoodie_SleeveAssembly_${suffix}`;

  // Smooth continuous shoulder rollover arc anchored cleanly INSIDE the torso cavity
  // so the upper sleeve contour continues the torso shoulder slope with zero step or gap.
  const controlPts = [
    new THREE.Vector3(side * 0.305, 1.452, -0.008), // Closed inner cap strictly inside torso roof
    new THREE.Vector3(side * 0.415, 1.444, -0.008), // Smooth armscye transit below torso shoulder
    new THREE.Vector3(side * 0.498, 1.392, -0.011), // Dropped shoulder rollover (matches torso slope!)
    new THREE.Vector3(side * 0.556, 1.278, -0.016), // Upper bicep
    new THREE.Vector3(side * 0.588, 1.148, -0.020), // Elbow contour
    new THREE.Vector3(side * 0.614, 1.002, 0.004),  // Forearm / wrist stack zone
    new THREE.Vector3(side * 0.628, 0.914, 0.022),  // Wrist gather entering ribbed cuff
  ];

  const sleeveCurve = new THREE.CatmullRomCurve3(controlPts, false, 'catmullrom', 0.5);
  const nv = cfg.sleeveNv;
  const nu = cfg.sleeveNu;
  const frames = computeSleeveFrames(THREE, sleeveCurve, nv);

  // For right-handed frame (N, B, T), +N points roughly +X on both arms.
  // Shift phi by π on the +X arm so u = 0.5 always lands on the OUTER lateral face of the sleeve,
  // and the UV seam (u = 0 / 1) always hides cleanly along the inner underarm!
  const phiOffset = side > 0 ? Math.PI : 0;

  const sleeveGeo = buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const t = j / nV; // 0 = closed inner shoulder cap, 1 = wrist gather
      const phi = uf * Math.PI * 2 + phiOffset;
      const frame = frames[j];

      // Sculpted oversized sleeve cross-section along arm length
      // Closed tapered dome at t = 0..0.06 buried inside torso so no hollow opening can ever show!
      let rLat, rFB;
      if (t < 0.06) {
        const p = t / 0.06;
        const capScale = Math.max(0.015, Math.sin(p * Math.PI * 0.5));
        rLat = 0.114 * capScale;
        rFB = 0.128 * capScale;
      } else if (t < 0.28) {
        const p = (t - 0.06) / 0.22;
        rLat = lerp(0.114, 0.144, smoothstep(0, 1, p));
        rFB = lerp(0.128, 0.155, smoothstep(0, 1, p));
      } else if (t < 0.78) {
        const p = (t - 0.28) / 0.50;
        rLat = lerp(0.144, 0.136, p) + Math.sin(p * Math.PI) * 0.004;
        rFB = lerp(0.155, 0.138, p);
      } else {
        // Oversized streetwear forearm balloon / stack gathering neatly into wrist cuff
        const p = (t - 0.78) / 0.22;
        const stackPuff = Math.sin(Math.min(1, p * 1.4) * Math.PI) * 0.012;
        rLat = lerp(0.136, 0.092, smoothstep(0.15, 1.0, p)) + stackPuff;
        rFB = lerp(0.138, 0.092, smoothstep(0.15, 1.0, p)) + stackPuff;
      }

      // Soft squircle cross-section (n = 2.22)
      const se = superellipse(phi, rLat, rFB, 2.22);
      let dN = se.x;
      let dB = se.z;

      // Subtle sculpted elbow crease on inner front (+B) and fullness on back (-B)
      const elbowEnv = Math.exp(-Math.pow((t - 0.52) / 0.11, 2));
      const innerBend = Math.max(0, Math.sin(phi)); // +B front crease
      const elbowFold = Math.sin((t - 0.52) * 42.0) * 0.0042 * elbowEnv * (0.35 + 0.65 * innerBend);

      // Subtle wrist stacking fabric pleats right above cuff
      const gatherEnv = smoothstep(0.76, 0.98, t);
      const gatherPleats = Math.sin(phi * 9.0 + side * 0.6) * 0.0038 * gatherEnv;
      const radialAdd = elbowFold + gatherPleats;

      const radLen = Math.hypot(dN, dB) || 1;
      dN += (dN / radLen) * radialAdd;
      dB += (dB / radLen) * radialAdd;

      const x = frame.point.x + frame.N.x * dN + frame.B.x * dB;
      const y = frame.point.y + frame.N.y * dN + frame.B.y * dB;
      const z = frame.point.z + frame.N.z * dN + frame.B.z * dB;

      return {
        x,
        y,
        z,
        u: 1 - uf, // Non-mirrored left-to-right across outer sleeve face on both L (+X) and R (-X) arms!
        v: 1 - t,  // Right-side up: v = 1 at shoulder, v = 0 at wrist cuff
      };
    },
    { flipWinding: false }
  );

  const sleeveMesh = new THREE.Mesh(sleeveGeo, sleeveMat);
  sleeveMesh.name = `Hoodie_Sleeve_${suffix}`;
  sleeveMesh.castShadow = true;
  sleeveMesh.receiveShadow = true;
  sleeveMesh.userData.stickerZone = isLeft ? 'leftSleeve' : 'rightSleeve';
  sleeveGeo.computeBoundingBox();
  sleeveGeo.computeBoundingSphere();
  group.add(sleeveMesh);

  // --- Sculpted Ribbed Wrist Cuff (Continuing Along Exact Forearm Tangent) ---
  const endFrame = frames[frames.length - 1];
  const cuffLen = 0.098;
  const cuffNu = cfg.cuffNu;
  const cuffNv = cfg.cuffNv;
  const cuffRibs = cfg.cuffFlutes;

  const cuffGeo = buildParametricGrid(
    THREE,
    cuffNu,
    cuffNv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const vf = j / nV; // 0 = top inside sleeve gather, 0.78 = bottom cuff rim, 1.0 = rolled inner return
      const phi = uf * Math.PI * 2 + phiOffset;

      let dist, rad, fluteAmp;
      if (vf <= 0.78) {
        const p = vf / 0.78;
        dist = lerp(-0.010, cuffLen, p);
        rad = lerp(0.095, 0.080, smoothstep(0, 1, p)) + Math.sin(p * Math.PI) * 0.0025;
        fluteAmp = 0.0032 * Math.sin(clamp(p * 1.05, 0, 1) * Math.PI * 0.94);
      } else {
        // Rolled solid inner cuff lip so looking up the wrist never shows thin paper edges
        const p = (vf - 0.78) / 0.22;
        const ang = p * Math.PI * 0.5;
        dist = cuffLen + 0.006 * Math.sin(ang) - 0.032 * (1 - Math.cos(ang));
        rad = lerp(0.080, 0.068, p);
        fluteAmp = 0.001 * (1 - p);
      }

      const se = superellipse(phi, rad, rad * 1.03, 2.2);
      const flute = cuffRibs > 0 ? Math.cos(phi * cuffRibs) * fluteAmp : 0;
      const rLen = Math.hypot(se.x, se.z) || 1;
      const dN = se.x + (se.x / rLen) * flute;
      const dB = se.z + (se.z / rLen) * flute;

      return {
        x: endFrame.point.x + endFrame.T.x * dist + endFrame.N.x * dN + endFrame.B.x * dB,
        y: endFrame.point.y + endFrame.T.y * dist + endFrame.N.y * dN + endFrame.B.y * dB,
        z: endFrame.point.z + endFrame.T.z * dist + endFrame.N.z * dN + endFrame.B.z * dB,
        u: uf,
        v: 1 - vf,
      };
    },
    { flipWinding: false }
  );

  const cuffMesh = new THREE.Mesh(cuffGeo, ribMat);
  cuffMesh.name = `Hoodie_Cuff_${suffix}`;
  cuffMesh.castShadow = true;
  cuffMesh.receiveShadow = true;
  group.add(cuffMesh);

  // --- Subtle Dropped-Shoulder Seam Stitch (Studio HD only) ---
  if (cfg.includeStitches) {
    const seamFrameIdx = Math.round(nv * 0.30);
    const seamFrame = frames[seamFrameIdx];
    const seamPts = [];
    for (let k = 0; k < 24; k++) {
      const phi = (k / 24) * Math.PI * 2;
      const se = superellipse(phi, 0.145, 0.156, 2.22);
      seamPts.push(
        new THREE.Vector3(
          seamFrame.point.x + seamFrame.N.x * se.x + seamFrame.B.x * se.z,
          seamFrame.point.y + seamFrame.N.y * se.x + seamFrame.B.y * se.z,
          seamFrame.point.z + seamFrame.N.z * se.x + seamFrame.B.z * se.z
        )
      );
    }
    const seamCurve = new THREE.CatmullRomCurve3(seamPts, true);
    const seamGeo = new THREE.TubeGeometry(seamCurve, 32, 0.0026, 6, true);
    const seamMesh = new THREE.Mesh(seamGeo, stitchMat);
    seamMesh.name = `Hoodie_ShoulderSeam_${suffix}`;
    seamMesh.receiveShadow = true;
    group.add(seamMesh);
  }

  // Exact wrist exit point & frame for Mannequin hand alignment
  const cuffExit = endFrame.point.clone().addScaledVector(endFrame.T, cuffLen);

  return {
    group,
    wristAnchor: {
      origin: cuffExit,
      T: endFrame.T.clone(),
      N: endFrame.N.clone(),
      B: endFrame.B.clone(),
      side,
    },
  };
}

// ---------------------------------------------------------------------------
// Sculpted 3D Hood — HOOD DOWN State (Plush Multi-Folded Collar & Back Drape)
// ---------------------------------------------------------------------------

function buildHoodDownGroup(THREE, bodyMat, liningMat, stitchMat, cfg) {
  const group = new THREE.Group();
  group.name = 'Hoodie_HoodDownGroup';

  // --- 1. Sculpted Overlapping Collar Neckband (Cradles Neck & Bridges Torso Opening) ---
  const collarNu = cfg.hoodDownCollarNu;
  const collarNv = cfg.hoodDownCollarNv;
  const collarGeo = buildParametricGrid(
    THREE,
    collarNu,
    collarNv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const theta = (1 - uf) * Math.PI * 2; // Decreasing θ -> outward winding
      const vf = j / nV; // 0 = outer base on torso collar → 0.55 = thick top rim → 1.0 = inner lining drop

      const sinT = Math.sin(theta);
      const frontScoop = Math.pow(Math.max(0, sinT), 1.6);
      const backLift = Math.pow(Math.max(0, -sinT), 1.4);

      const baseY = 1.662 - 0.062 * frontScoop;
      const topY = 1.702 - 0.044 * frontScoop + 0.016 * backLift;

      // Cross-section loops smoothly over a plush collar roll
      const rollAng = vf * Math.PI; // 0 = outer base, π/2 = top crest, π = inner lining
      const radScale = lerp(1.06, 0.84, smoothstep(0.35, 1.0, vf)) + Math.sin(rollAng) * 0.055;
      const a = 0.198 * radScale;
      const b = 0.190 * radScale;
      const y =
        vf <= 0.55
          ? lerp(baseY - 0.012, topY, Math.sin((vf / 0.55) * Math.PI * 0.5))
          : lerp(topY, baseY - 0.025, smoothstep(0.55, 1.0, vf));

      const se = superellipse(theta, a, b, 2.12);
      // Slight subtle criss-cross front overlap fullness at throat (+Z)
      const throatPuff = frontScoop * Math.sin(rollAng) * 0.016;

      return {
        x: se.x,
        y,
        z: se.z + throatPuff,
        u: uf * 2.0,
        v: vf,
      };
    },
    { flipWinding: false }
  );

  // Split collar into outer fabric and inner contrasting lining proportionally
  const collarStride = collarNu * 6;
  const splitRow = Math.max(1, Math.min(collarNv - 1, Math.round(collarNv * 0.56)));
  collarGeo.clearGroups();
  collarGeo.addGroup(0, splitRow * collarStride, 0);
  collarGeo.addGroup(splitRow * collarStride, (collarNv - splitRow) * collarStride, 1);

  const collarMesh = new THREE.Mesh(collarGeo, [bodyMat, liningMat]);
  collarMesh.name = 'Hoodie_HoodDown_Collar';
  collarMesh.castShadow = true;
  collarMesh.receiveShadow = true;
  group.add(collarMesh);

  // --- 2. Sculpted Multi-Folded Draped Back Hood Pouch (Outer Shell + Inner Lining) ---
  // Sweeps U-arch from right collar (-X) around the upper back (-Z) to left collar (+X).
  // Compactly rests across y ∈ [1.46, 1.73] so the mid/lower back print stays 100% unobstructed!
  // Cross-section in (dr = backward -Z, dy = upward +Y) traces a clean non-self-intersecting
  // counter-clockwise thick cloth fold so every normal faces strictly outward with flipWinding: true.
  const nu = cfg.hoodDownDrapeNu;
  const nv = cfg.hoodDownDrapeNv;

  // Smooth Catmull-style piecewise profile (dr, dy) for the resting folded hood cross-section:
  //   0.00..0.18: underside tucked against upper back
  //   0.18..0.62: outer plush draped back hood shell with 2 natural horizontal gravity folds (bodyMat)
  //   0.62..0.72: thick rolled upper hood rim crest behind nape
  //   0.72..1.00: visible contrasting inner lining descending into resting hood bowl (liningMat)
  const profileKeys = [
    [0.015, -0.030], // 0.00 tucked at back neck seam
    [0.068, -0.122], // 0.11 under-drape resting on upper shoulder blades
    [0.142, -0.168], // 0.22 bottom-back fold under-curve (clears back graphic zone!)
    [0.194, -0.138], // 0.33 lower plush gravity fold crest
    [0.178, -0.078], // 0.44 soft mid horizontal fabric crease
    [0.182, -0.014], // 0.55 upper plush gravity fold crest
    [0.136,  0.056], // 0.66 outer upper hood rim
    [0.104,  0.068], // 0.72 thick rolled rim top (safely behind nape at z < -0.27)
    [0.080,  0.044], // 0.79 inner rim entry (lining starts)
    [0.092, -0.032], // 0.88 recessed visible inner lining hollow
    [0.054, -0.064], // 0.94 inner lining bowl floor
    [0.015, -0.028], // 1.00 tucked cleanly back into collar interior
  ];

  function sampleFoldProfile(vf) {
    const nSeg = profileKeys.length - 1;
    const f = clamp(vf, 0, 1) * nSeg;
    const idx = Math.min(nSeg - 1, Math.floor(f));
    const t = f - idx;
    const p0 = profileKeys[Math.max(0, idx - 1)];
    const p1 = profileKeys[idx];
    const p2 = profileKeys[Math.min(nSeg, idx + 1)];
    const p3 = profileKeys[Math.min(nSeg, idx + 2)];
    // Catmull-Rom spline evaluation for silky-smooth cloth curves
    const t2 = t * t;
    const t3 = t2 * t;
    const dr =
      0.5 *
      (2 * p1[0] +
        (-p0[0] + p2[0]) * t +
        (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
        (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
    const dy =
      0.5 *
      (2 * p1[1] +
        (-p0[1] + p2[1]) * t +
        (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
        (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
    return { dr, dy };
  }

  function evalHoodDownPoint(uf, vf) {
    // s ∈ [-1, +1]: -1 = right side collar (-X), 0 = center back (-Z), +1 = left side collar (+X)
    const s = uf * 2 - 1;
    const archCenter = Math.cos(s * Math.PI * 0.5);
    const archEnv = Math.pow(Math.max(0, archCenter), 0.72);
    const sideAngle = s * Math.PI * 0.60; // Sweeps ±108° around the back of the neck

    // Anchor circle wrapping around back & sides of collar
    const anchorX = Math.sin(sideAngle) * 0.214;
    const anchorZ = -Math.cos(sideAngle) * 0.194 - 0.018;
    const anchorY = 1.662 - 0.044 * (1 - archEnv);

    // Outward radial drape direction in XZ (pointing backward & softly across shoulders)
    const dirX = Math.sin(sideAngle) * 0.56;
    const dirZ = -Math.cos(sideAngle) * 0.94 - 0.16 * archEnv;
    const dirLen = Math.hypot(dirX, dirZ) || 1;
    const nx = dirX / dirLen;
    const nz = dirZ / dirLen;

    const prof = sampleFoldProfile(vf);
    const scaleR = 0.24 + 0.76 * archEnv;
    const scaleY = 0.20 + 0.80 * archEnv;
    const dr = prof.dr * scaleR;
    const dy = prof.dy * scaleY;

    // Gentle shoulder-drape corner fullness on the resting back hood
    const cornerFlare = Math.sin(s * Math.PI) * Math.sin(clamp(vf / 0.72, 0, 1) * Math.PI) * 0.036;

    let x = anchorX + nx * dr + cornerFlare;
    let y = anchorY + dy;
    let z = anchorZ + nz * dr;

    // Smoothly tuck left/right tips flush into the front collar neckband at |s| → 1
    const tipPinch = smoothstep(0.84, 1.0, Math.abs(s));
    x = lerp(x, Math.sign(s) * 0.194, tipPinch * 0.68);
    y = lerp(y, 1.638, tipPinch * 0.72);
    z = lerp(z, 0.068, tipPinch * 0.68);

    return { x, y, z };
  }

  const drapeGeo = buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const vf = j / nV;
      const pt = evalHoodDownPoint(uf, vf);
      return {
        x: pt.x,
        y: pt.y,
        z: pt.z,
        u: uf * 1.4,
        v: vf * 1.2,
      };
    },
    { flipWinding: true }
  );

  // Split material groups right at the top rolled hood rim crest (vf ≈ 0.72)
  const drapeStride = nu * 6;
  const drapeSplit = Math.max(1, Math.min(nv - 1, Math.round(nv * 0.72)));
  drapeGeo.clearGroups();
  drapeGeo.addGroup(0, drapeSplit * drapeStride, 0); // Outer folded shell (bodyMat)
  drapeGeo.addGroup(drapeSplit * drapeStride, (nv - drapeSplit) * drapeStride, 1); // Inner lining (liningMat)

  const drapeMesh = new THREE.Mesh(drapeGeo, [bodyMat, liningMat]);
  drapeMesh.name = 'Hoodie_HoodDown_Drape';
  drapeMesh.castShadow = true;
  drapeMesh.receiveShadow = true;
  group.add(drapeMesh);

  // --- 3. Sculpted Folded Rim Stitch Accent (Studio HD only) ---
  if (cfg.includeStitches) {
    const rimPts = [];
    for (let k = 2; k <= 30; k++) {
      const uf = k / 32;
      const pt = evalHoodDownPoint(uf, 0.715);
      rimPts.push(new THREE.Vector3(pt.x, pt.y + 0.0025, pt.z - 0.002));
    }
    const rimCurve = new THREE.CatmullRomCurve3(rimPts);
    const rimStitchMesh = new THREE.Mesh(
      new THREE.TubeGeometry(rimCurve, 36, 0.0028, 6, false),
      stitchMat
    );
    rimStitchMesh.name = 'Hoodie_HoodDown_RimStitch';
    rimStitchMesh.receiveShadow = true;
    group.add(rimStitchMesh);
  }

  return group;
}

// ---------------------------------------------------------------------------
// Sculpted 3D Hood — HOOD UP State (Enveloping Roblox R15 Head, Zero Clipping!)
// ---------------------------------------------------------------------------

function buildHoodUpGroup(THREE, bodyMat, liningMat, stitchMat, cfg, deepCloak = false) {
  const group = new THREE.Group();
  group.name = 'Hoodie_HoodUpGroup';

  // Evaluates either the OUTER hood surface (layer = 0) or INNER lining surface (layer = 1).
  //   alpha ∈ [0, 2π]: 0 = top center forehead, π/2 = +X cheek, π = bottom center throat, 3π/2 = -X cheek
  //   t ∈ [0, 1]:      0 = front face opening rim, 1 = center-back vertical hood seam (x = 0)
  // Guaranteed >= 0.060 clearance around Roblox head (r = 0.210, y ∈ [1.72, 2.16]).
  function evalHoodUpSurface(alpha, t, wallInset = 0) {
    const sa = Math.sin(alpha);
    const ca = Math.cos(alpha);

    // Squircle face opening profile (n = 2.38) frames Roblox blocky-rounded head cleanly
    const sx = sgnPow(sa, 2 / 2.38);
    const cy = sgnPow(ca, 2 / 2.38);

    // Front face rim coordinates (t = 0) — deeper dramatic anime cowl overhang for 'cloak-hood'!
    const extraDepth = deepCloak ? 0.036 : 0.0;
    const extraCrown = deepCloak ? 0.018 : 0.0;
    const xRim = (0.298 + (deepCloak ? 0.010 : 0) - wallInset) * sx;
    const yRim = 1.948 + (0.318 + extraCrown - wallInset) * cy;
    // Forehead visor overhangs nicely (+0.208 / +0.244 for cloak), cheeks frame head, throat meets collar
    const foreheadPush = Math.pow(Math.max(0, ca), 1.5) * (0.068 + extraDepth);
    const throatPush = Math.pow(Math.max(0, -ca), 1.8) * 0.078;
    const zRim = 0.140 + (deepCloak ? 0.018 : 0) + foreheadPush + throatPush - wallInset * 0.32;

    // Back center-seam vertical spine curve at t = 1 (strictly in x = 0 plane -> clean real hood seam!)
    const ySpine = 1.952 + (0.304 + extraCrown - wallInset * 0.85) * ca;
    const zSpine = -0.230 - (0.126 + (deepCloak ? 0.018 : 0) - wallInset * 0.9) * (1 - ca * ca) + wallInset * 0.42;

    // Width envelope swells smoothly around the head temples/sides then tapers cleanly to x = 0 back seam
    const widthCurve = Math.pow(Math.cos(t * Math.PI * 0.5), 0.54) * (1 + 0.165 * Math.sin(t * Math.PI));
    const x = xRim * widthCurve;

    // Crown arch rises gently above forehead to y ≈ 2.310 (outer) / 2.336 (cloak-hood)
    const crownLift = Math.sin(t * Math.PI) * (0.052 + extraCrown * 0.5) * Math.max(0, ca) * (1 - wallInset * 5.0);
    const neckDrape = Math.sin(t * Math.PI) * 0.012 * Math.pow(Math.max(0, -ca), 1.6);
    const y = lerp(yRim, ySpine, smoothstep(0, 1, t)) + crownLift - neckDrape;

    // Curved Z progression wrapping smoothly around head depth
    const zArch = Math.pow(Math.sin(t * Math.PI * 0.5), 0.92);
    let z = lerp(zRim, zSpine, zArch);

    // Subtle structured crown peak ridge along top-back seam (deeper dramatic anime cowl point for cloak!)
    const peakMask = Math.pow(Math.max(0, ca), 3.0) * smoothstep(0.55, 1.0, t);
    z -= peakMask * (deepCloak ? 0.032 : 0.018) * (1 - wallInset * 10);

    return { x, y, z };
  }

  // --- 1. Continuous Double-Walled Hood Shell (Outer Shell → Plush Rolled Front Rim → Inner Lining) ---
  // Parametric grid (nu around alpha ∈ [0, 2π], nv along cross-section profile):
  //   j = 0..22:   Outer shell from back seam (t = 1) forward to front rim (t = 0)   -> material 0 (bodyMat)
  //   j = 22..28:  Thick 180° rolled front face rim (radius = 0.017)                -> material 0 (bodyMat)
  //   j = 28..44:  Inner contrasting lining from front rim (t = 0) to back (t = 1)  -> material 1 (liningMat)
  const nu = cfg.hoodUpNu;
  const nOuter = cfg.hoodUpOuter;
  const nRim = cfg.hoodUpRim;
  const nInner = cfg.hoodUpInner;
  const nv = nOuter + nRim + nInner;
  const wallThickness = 0.032;

  function evalHoodUpFull(uf, rowIdx) {
    const alpha = uf * Math.PI * 2; // 0 (top) → π/2 (+X) → π (throat) → 3π/2 (-X) → 2π (top)
    if (rowIdx <= nOuter) {
      const t = 1 - rowIdx / nOuter; // 1 (back seam) → 0 (front outer rim)
      const pt = evalHoodUpSurface(alpha, t, 0);
      return { x: pt.x, y: pt.y, z: pt.z, u: uf * 1.6, v: t };
    } else if (rowIdx < nOuter + nRim) {
      // Smooth 180° rolled plush front rim linking outer shell to inner lining
      const p = (rowIdx - nOuter) / nRim; // 0..1
      const ang = p * Math.PI;
      const pOut = evalHoodUpSurface(alpha, 0, 0);
      const pIn = evalHoodUpSurface(alpha, 0, wallThickness);
      const midX = 0.5 * (pOut.x + pIn.x);
      const midY = 0.5 * (pOut.y + pIn.y);
      const midZ = 0.5 * (pOut.z + pIn.z);
      const halfX = 0.5 * (pOut.x - pIn.x);
      const halfY = 0.5 * (pOut.y - pIn.y);
      const bulgeZ = Math.sin(ang) * 0.019;
      return {
        x: midX + halfX * Math.cos(ang),
        y: midY + halfY * Math.cos(ang),
        z: midZ + bulgeZ,
        u: uf * 1.6,
        v: p * 0.15,
      };
    } else {
      const t = (rowIdx - (nOuter + nRim)) / nInner; // 0 (front inner rim) → 1 (back inner seam)
      const pt = evalHoodUpSurface(alpha, t, wallThickness);
      return { x: pt.x, y: pt.y, z: pt.z, u: uf * 1.6, v: t };
    }
  }

  // Verify winding order!
  // On the outer shell (rowIdx increasing = t decreasing from back -Z toward front +Z):
  //   At alpha = 0 (top forehead): ∂P/∂u points +X; ∂P/∂v (increasing row) points +Z.
  //   (+X) × (+Z) = -Y (INWARD!) -> Therefore flipWinding: true gives (+Y) OUTWARD on outer shell,
  //   AND automatically gives inward-facing normals (facing the head cavity!) on the reversed inner lining!
  const hoodGeo = buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU) => evalHoodUpFull(i / nU, j),
    { flipWinding: true }
  );

  // Split material groups right at the middle of the rolled front rim so the contrasting lining peeks cleanly!
  const rowTris = nu * 6;
  const splitRow = nOuter + Math.floor(nRim * 0.55); // Row 25 -> outer + outer half of rolled rim = body, inner half + lining = lining
  hoodGeo.clearGroups();
  hoodGeo.addGroup(0, splitRow * rowTris, 0);
  hoodGeo.addGroup(splitRow * rowTris, (nv - splitRow) * rowTris, 1);

  const hoodMesh = new THREE.Mesh(hoodGeo, [bodyMat, liningMat]);
  hoodMesh.name = 'Hoodie_HoodUp_Shell';
  hoodMesh.castShadow = true;
  hoodMesh.receiveShadow = true;
  group.add(hoodMesh);

  // --- 2. Sculpted Collar Skirt Bridging Hood-Up Base Smoothly Onto Torso Shoulders ---
  const skirtNu = cfg.hoodUpSkirtNu;
  const skirtNv = cfg.hoodUpSkirtNv;
  const skirtGeo = buildParametricGrid(
    THREE,
    skirtNu,
    skirtNv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const theta = (1 - uf) * Math.PI * 2;
      const vf = j / nV; // 0 = lower shoulder overlap on torso, 1 = tucked cleanly inside hood base
      const sinT = Math.sin(theta);
      const frontScoop = Math.pow(Math.max(0, sinT), 1.6);

      const a = lerp(0.242, 0.214, smoothstep(0, 1, vf));
      const b = lerp(0.228, 0.205, smoothstep(0, 1, vf));
      const yBase = 1.648 - 0.056 * frontScoop;
      const y = lerp(yBase - 0.018, yBase + 0.058, vf);
      const se = superellipse(theta, a, b, 2.2);

      // Slight criss-cross front overlap fullness at throat (+Z)
      const throatOverlap = frontScoop * Math.sin(vf * Math.PI) * 0.018;
      return {
        x: se.x,
        y,
        z: se.z + throatOverlap,
        u: uf * 2.0,
        v: vf,
      };
    },
    { flipWinding: false }
  );

  const skirtMesh = new THREE.Mesh(skirtGeo, bodyMat);
  skirtMesh.name = 'Hoodie_HoodUp_CollarBase';
  skirtMesh.castShadow = true;
  skirtMesh.receiveShadow = true;
  group.add(skirtMesh);

  // --- 3. Sculpted Top-Stitched Front Rim & Center Crown Seam Accents (Studio HD only) ---
  if (cfg.includeStitches) {
    const frontRimPts = [];
    for (let k = 0; k <= 40; k++) {
      const alpha = (k / 40) * Math.PI * 2;
      const pt = evalHoodUpSurface(alpha, 0.075, -0.002);
      frontRimPts.push(new THREE.Vector3(pt.x, pt.y, pt.z));
    }
    const frontRimCurve = new THREE.CatmullRomCurve3(frontRimPts, true);
    const frontRimStitch = new THREE.Mesh(
      new THREE.TubeGeometry(frontRimCurve, 56, 0.0028, 6, true),
      stitchMat
    );
    frontRimStitch.name = 'Hoodie_HoodUp_RimStitch';
    frontRimStitch.receiveShadow = true;
    group.add(frontRimStitch);

    // Center-crown & center-back hood seam line
    const crownSeamPts = [];
    for (let k = 0; k <= 16; k++) {
      const t = k / 16;
      const pt = evalHoodUpSurface(0, t, -0.0025);
      crownSeamPts.push(new THREE.Vector3(pt.x, pt.y, pt.z));
    }
    for (let k = 1; k <= 14; k++) {
      const alpha = (k / 14) * Math.PI;
      const pt = evalHoodUpSurface(alpha, 1.0, -0.0025);
      crownSeamPts.push(new THREE.Vector3(pt.x, pt.y, pt.z));
    }
    const crownCurve = new THREE.CatmullRomCurve3(crownSeamPts, false);
    const crownStitch = new THREE.Mesh(
      new THREE.TubeGeometry(crownCurve, 44, 0.0028, 6, false),
      stitchMat
    );
    crownStitch.name = 'Hoodie_HoodUp_CrownSeam';
    crownStitch.receiveShadow = true;
    group.add(crownStitch);
  }

  return group;
}

// ---------------------------------------------------------------------------
// Drawstrings, Metallic Grommet Eyelets & Cylindrical Aglet Tips
// ---------------------------------------------------------------------------

function buildDrawstringsGroup(THREE, drawstringMat, agletMat, interiorMat, cfg) {
  const group = new THREE.Group();
  group.name = 'Hoodie_DrawstringsGroup';

  for (const side of [-1, 1]) {
    const suffix = side > 0 ? 'L' : 'R';
    const xBase = side * 0.068;
    const yBase = 1.612;
    const zBase = 0.222;

    // 1. Metallic Grommet Eyelet Ring (flush on front collar throat)
    const grommetGroup = new THREE.Group();
    grommetGroup.name = `Hoodie_Grommet_${suffix}`;
    grommetGroup.position.set(xBase, yBase, zBase);
    grommetGroup.rotation.set(-0.22, side * 0.24, 0);

    const grommetRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.0135, 0.0042, cfg.grommetRadial, cfg.grommetTubular),
      agletMat
    );
    grommetRing.name = `Hoodie_GrommetRing_${suffix}`;
    grommetRing.castShadow = true;
    grommetRing.receiveShadow = true;
    grommetGroup.add(grommetRing);

    const grommetHole = new THREE.Mesh(new THREE.CircleGeometry(0.0105, cfg.grommetHoleSegs), interiorMat);
    grommetHole.name = `Hoodie_GrommetHole_${suffix}`;
    grommetHole.position.z = -0.001;
    grommetGroup.add(grommetHole);
    group.add(grommetGroup);

    // 2. Sculpted Organic Hanging Drawstring Cord (sampled conformally over chest with guaranteed clearance!)
    // Slight natural asymmetry between left & right lengths for handcrafted realism
    const endV = side < 0 ? 0.470 : 0.508;
    const sampleCordPt = (xOff, vTorso, clearance) => {
      const { pt, nrm } = sampleFrontTorsoAtX(xBase + side * xOff, vTorso);
      return new THREE.Vector3(
        pt.x + nrm.nx * clearance,
        pt.y + nrm.ny * clearance,
        pt.z + nrm.nz * clearance
      );
    };

    const curvePts = [
      new THREE.Vector3(xBase, yBase, zBase - 0.004),
      new THREE.Vector3(xBase + side * 0.007, yBase - 0.026, zBase + 0.036),
      sampleCordPt(0.014, 0.74, 0.022),
      sampleCordPt(0.011, 0.62, 0.019),
      sampleCordPt(0.019, lerp(endV, 0.62, 0.35), 0.018),
      sampleCordPt(0.013, endV, 0.018),
    ];

    const cordCurve = new THREE.CatmullRomCurve3(curvePts);
    const cordGeo = new THREE.TubeGeometry(cordCurve, cfg.cordTubular, 0.0076, cfg.cordRadial, false);
    const cordMesh = new THREE.Mesh(cordGeo, drawstringMat);
    cordMesh.name = `Hoodie_Drawstring_${suffix}`;
    cordMesh.castShadow = true;
    cordMesh.receiveShadow = true;
    group.add(cordMesh);

    // 3. Metallic Cylindrical Aglet Tip (aligned precisely to end tangent of cord)
    const endPt = cordCurve.getPoint(1.0);
    const endTan = cordCurve.getTangent(1.0).normalize();
    const agletLen = 0.036;

    const agletGroup = new THREE.Group();
    agletGroup.name = `Hoodie_Aglet_${suffix}`;
    agletGroup.position.copy(endPt).addScaledVector(endTan, agletLen * 0.42);
    agletGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), endTan);

    const agletBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0088, 0.0082, agletLen, cfg.agletRadial),
      agletMat
    );
    agletBody.name = `Hoodie_AgletBody_${suffix}`;
    agletBody.castShadow = true;
    agletBody.receiveShadow = true;
    agletGroup.add(agletBody);

    const agletCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.0082, cfg.agletCapW, cfg.agletCapH),
      agletMat
    );
    agletCap.name = `Hoodie_AgletCap_${suffix}`;
    agletCap.position.y = -agletLen * 0.5;
    agletCap.scale.set(1, 0.55, 1);
    agletGroup.add(agletCap);

    group.add(agletGroup);
  }

  return group;
}

// ---------------------------------------------------------------------------
// Stylized Roblox R15 Studio Mannequin (Rounded-Bevel Clay/Graphite Dummy)
// ---------------------------------------------------------------------------

/**
 * Builds a sleek rounded-bevel Roblox R15 limb block (superellipse cross-section
 * with smooth rounded top & bottom caps — unmistakably Roblox, zero harsh primitive boxes!).
 */
function buildRoundedLimbGeometry(THREE, wTop, dTop, wBot, dBot, height, bevel = 0.032, superN = 4.2) {
  const nu = 36;
  const nv = 16;
  const halfH = height * 0.5;
  const bev = Math.min(bevel, height * 0.35);

  return buildParametricGrid(
    THREE,
    nu,
    nv,
    (i, j, nU, nV) => {
      const uf = i / nU;
      const theta = (1 - uf) * Math.PI * 2;
      const vf = j / nV; // 0 = bottom pole, 1 = top pole

      let y, scaleCap, tVert;
      if (vf < 0.20) {
        const p = vf / 0.20; // 0 (bottom center) → 1 (lower bevel edge)
        const ang = p * Math.PI * 0.5;
        scaleCap = Math.sin(ang);
        y = -halfH + bev * (1 - Math.cos(ang));
        tVert = 0;
      } else if (vf <= 0.80) {
        const p = (vf - 0.20) / 0.60;
        scaleCap = 1.0;
        y = lerp(-halfH + bev, halfH - bev, p);
        tVert = p;
      } else {
        const p = (vf - 0.80) / 0.20; // 0 (upper bevel edge) → 1 (top center)
        const ang = p * Math.PI * 0.5;
        scaleCap = Math.cos(ang);
        y = halfH - bev + bev * Math.sin(ang);
        tVert = 1;
      }

      const a = lerp(wBot, wTop, tVert) * 0.5 * Math.max(0.002, scaleCap);
      const b = lerp(dBot, dTop, tVert) * 0.5 * Math.max(0.002, scaleCap);
      const se = superellipse(theta, a, b, superN);

      return {
        x: se.x,
        y,
        z: se.z,
        u: uf,
        v: vf,
      };
    },
    { flipWinding: false }
  );
}

/**
 * Builds the iconic Roblox R15 rounded-cylinder head using a smooth Lathe profile.
 * Height = 0.44 (y = -0.22 to +0.22), Radius = 0.210.
 */
function buildRobloxHeadGeometry(THREE) {
  const radius = 0.210;
  const halfH = 0.220;
  const bevel = 0.072;
  const pts = [];

  // Bottom pole to lower bevel
  pts.push(new THREE.Vector2(0.001, -halfH));
  for (let k = 0; k <= 10; k++) {
    const ang = (k / 10) * Math.PI * 0.5;
    pts.push(
      new THREE.Vector2(
        (radius - bevel) + bevel * Math.sin(ang),
        -(halfH - bevel) - bevel * Math.cos(ang)
      )
    );
  }
  // Smooth vertical cylinder cheek wall (subtle barrel fullness of 0.003 for crisp specular highlight)
  pts.push(new THREE.Vector2(radius + 0.003, 0));
  // Upper bevel to crown pole
  for (let k = 0; k <= 10; k++) {
    const ang = (k / 10) * Math.PI * 0.5;
    pts.push(
      new THREE.Vector2(
        (radius - bevel) + bevel * Math.cos(ang),
        (halfH - bevel) + bevel * Math.sin(ang)
      )
    );
  }
  pts.push(new THREE.Vector2(0.001, halfH));

  return new THREE.LatheGeometry(pts, 48);
}

/**
 * Builds stylized rounded R15 sneaker/foot resting cleanly on y = 0.000.
 */
function buildRobloxShoeGroup(THREE, mainMat, accentMat, suffix) {
  const shoeGroup = new THREE.Group();

  // Outsole resting flat at y = 0.000 → 0.036
  const soleGeo = buildRoundedLimbGeometry(THREE, 0.242, 0.315, 0.248, 0.322, 0.038, 0.009, 3.8);
  const soleMesh = new THREE.Mesh(soleGeo, accentMat);
  soleMesh.name = `Mannequin_ShoeSole_${suffix}`;
  soleMesh.position.set(0, 0.019, 0.022);
  soleMesh.castShadow = true;
  soleMesh.receiveShadow = true;
  shoeGroup.add(soleMesh);

  // Upper foot / sneaker body (y = 0.028 → 0.132)
  const upperGeo = buildRoundedLimbGeometry(THREE, 0.222, 0.258, 0.236, 0.305, 0.108, 0.026, 3.6);
  const upperMesh = new THREE.Mesh(upperGeo, mainMat);
  upperMesh.name = `Mannequin_ShoeUpper_${suffix}`;
  upperMesh.position.set(0, 0.080, 0.018);
  upperMesh.castShadow = true;
  upperMesh.receiveShadow = true;
  shoeGroup.add(upperMesh);

  return shoeGroup;
}

function buildMannequinGroup(THREE, wristAnchors, clayMat, accentMat) {
  const group = new THREE.Group();
  group.name = 'RobloxR15Mannequin';

  // --- 1. Iconic Roblox R15 Head (y = 1.72 → 2.16, centered at y = 1.94) ---
  const headMesh = new THREE.Mesh(buildRobloxHeadGeometry(THREE), clayMat);
  headMesh.name = 'Mannequin_Head';
  headMesh.position.set(0, 1.94, 0);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  group.add(headMesh);

  // --- 2. Neck (y = 1.60 → 1.75) ---
  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.104, 0.112, 0.165, 28), accentMat);
  neckMesh.name = 'Mannequin_Neck';
  neckMesh.position.set(0, 1.675, -0.004);
  neckMesh.castShadow = true;
  neckMesh.receiveShadow = true;
  group.add(neckMesh);

  // --- 3. Compact Inner Torso Dummy (Safely Clear of Oversized Hoodie Interior) ---
  const torsoDummyGeo = buildRoundedLimbGeometry(THREE, 0.54, 0.25, 0.48, 0.23, 0.62, 0.045, 3.6);
  const torsoDummy = new THREE.Mesh(torsoDummyGeo, accentMat);
  torsoDummy.name = 'Mannequin_InnerTorso';
  torsoDummy.position.set(0, 1.29, 0);
  torsoDummy.castShadow = false;
  torsoDummy.receiveShadow = true;
  group.add(torsoDummy);

  // Pelvis / hip block tucked neatly inside waist rib
  const pelvisGeo = buildRoundedLimbGeometry(THREE, 0.56, 0.26, 0.54, 0.25, 0.14, 0.025, 3.8);
  const pelvisMesh = new THREE.Mesh(pelvisGeo, accentMat);
  pelvisMesh.name = 'Mannequin_Pelvis';
  pelvisMesh.position.set(0, 0.92, 0);
  pelvisMesh.castShadow = true;
  pelvisMesh.receiveShadow = true;
  group.add(pelvisMesh);

  // --- 4. Stylized R15 Legs & Sneakers (Feet Flat at y = 0.000) ---
  const upperLegGeo = buildRoundedLimbGeometry(THREE, 0.266, 0.256, 0.250, 0.244, 0.42, 0.030, 4.2);
  const lowerLegGeo = buildRoundedLimbGeometry(THREE, 0.246, 0.240, 0.228, 0.226, 0.41, 0.028, 4.2);
  const kneeJointGeo = buildRoundedLimbGeometry(THREE, 0.224, 0.220, 0.224, 0.220, 0.055, 0.016, 3.4);

  for (const side of [-1, 1]) {
    const suffix = side > 0 ? 'L' : 'R';
    const legX = side * 0.168;

    const upperLeg = new THREE.Mesh(upperLegGeo, clayMat);
    upperLeg.name = `Mannequin_UpperLeg_${suffix}`;
    upperLeg.position.set(legX, 0.72, 0);
    upperLeg.castShadow = true;
    upperLeg.receiveShadow = true;
    group.add(upperLeg);

    const kneeJoint = new THREE.Mesh(kneeJointGeo, accentMat);
    kneeJoint.name = `Mannequin_Knee_${suffix}`;
    kneeJoint.position.set(legX, 0.515, 0.003);
    kneeJoint.castShadow = true;
    kneeJoint.receiveShadow = true;
    group.add(kneeJoint);

    const lowerLeg = new THREE.Mesh(lowerLegGeo, clayMat);
    lowerLeg.name = `Mannequin_LowerLeg_${suffix}`;
    lowerLeg.position.set(legX, 0.315, 0);
    lowerLeg.castShadow = true;
    lowerLeg.receiveShadow = true;
    group.add(lowerLeg);

    const shoe = buildRobloxShoeGroup(THREE, clayMat, accentMat, suffix);
    shoe.name = `Mannequin_Shoe_${suffix}`;
    shoe.position.set(legX, 0, 0);
    group.add(shoe);
  }

  // --- 5. Stylized R15 Hands Emerging Concentrically From Ribbed Wrist Cuffs ---
  const wristGeo = new THREE.CylinderGeometry(0.056, 0.052, 0.095, 20);
  const handGeo = buildRoundedLimbGeometry(THREE, 0.104, 0.096, 0.098, 0.088, 0.132, 0.024, 3.6);
  const thumbGeo = buildRoundedLimbGeometry(THREE, 0.042, 0.042, 0.036, 0.036, 0.068, 0.014, 2.8);

  for (const anchor of wristAnchors) {
    const suffix = anchor.side > 0 ? 'L' : 'R';
    const handGroup = new THREE.Group();
    handGroup.name = `Mannequin_Hand_${suffix}`;

    // Build orthonormal basis aligning local -Y along forearm exit tangent T
    const downAxis = anchor.T.clone().normalize();
    const basisMat = new THREE.Matrix4().makeBasis(
      anchor.N.clone().normalize(),
      downAxis.clone().negate(),
      anchor.B.clone().normalize()
    );
    handGroup.position.copy(anchor.origin);
    handGroup.quaternion.setFromRotationMatrix(basisMat);

    // Solid wrist connector extending upward inside the cuff (prevents any floating gap)
    const wristMesh = new THREE.Mesh(wristGeo, accentMat);
    wristMesh.name = `Mannequin_Wrist_${suffix}`;
    wristMesh.position.set(0, 0.022, 0);
    wristMesh.castShadow = true;
    wristMesh.receiveShadow = true;
    handGroup.add(wristMesh);

    // Rounded-bevel R15 hand block
    const handMesh = new THREE.Mesh(handGeo, clayMat);
    handMesh.name = `Mannequin_HandBlock_${suffix}`;
    handMesh.position.set(0, -0.068, 0);
    handMesh.castShadow = true;
    handMesh.receiveShadow = true;
    handGroup.add(handMesh);

    // Subtle sculpted inner thumb on the +Z inward palm edge
    const thumbMesh = new THREE.Mesh(thumbGeo, clayMat);
    thumbMesh.name = `Mannequin_Thumb_${suffix}`;
    thumbMesh.position.set(-anchor.side * 0.044, -0.046, 0.032);
    thumbMesh.rotation.set(0.32, 0, anchor.side * 0.28);
    thumbMesh.castShadow = true;
    thumbMesh.receiveShadow = true;
    handGroup.add(thumbMesh);

    group.add(handGroup);
  }

  return group;
}

// ---------------------------------------------------------------------------
// Texture & PBR Fabric Material Helpers
// ---------------------------------------------------------------------------

function configureTextureWrapping(THREE, tex, wrapMode) {
  if (!tex) return;
  if (wrapMode === 'sleeve') {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  } else if (wrapMode) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.needsUpdate = true;
}

/**
 * Resolves a Three.js Raycaster intersection hit on the hoodie into a 4-zone
 * sticker placement coordinate:
 *   { zone: 'front' | 'back' | 'leftSleeve' | 'rightSleeve', x: [0..1], y: [0..1] } | null
 * where x = hit.uv.x and y = 1 - hit.uv.y (matching Canvas 2D top-left origin).
 */
export function resolveStickerZoneFromHit(hit) {
  if (!hit || !hit.object || !hit.uv) return null;
  const obj = hit.object;
  const ud = obj.userData || {};
  let zone = null;

  if (Array.isArray(ud.stickerZonesByGroup)) {
    let matIdx = hit.face && Number.isInteger(hit.face.materialIndex) ? hit.face.materialIndex : -1;
    // Fallback via geometry.groups + faceIndex if mesh material was temporarily non-array
    const groups = obj.geometry && obj.geometry.groups;
    if (
      Array.isArray(groups) &&
      groups.length > 0 &&
      Number.isInteger(hit.faceIndex) &&
      (!Array.isArray(obj.material) || matIdx < 0)
    ) {
      const idxOffset = hit.faceIndex * 3;
      for (let g = 0; g < groups.length; g++) {
        const grp = groups[g];
        if (idxOffset >= grp.start && idxOffset < grp.start + grp.count) {
          matIdx = grp.materialIndex;
          break;
        }
      }
    }
    if (matIdx >= 0 && matIdx < ud.stickerZonesByGroup.length) {
      zone = ud.stickerZonesByGroup[matIdx] || null;
    }
  } else if (typeof ud.stickerZone === 'string' && ud.stickerZone) {
    zone = ud.stickerZone;
  }

  if (!zone) return null;
  const u = Number(hit.uv.x);
  const v = Number(hit.uv.y);
  if (!Number.isFinite(u) || !Number.isFinite(v)) return null;

  return {
    zone,
    x: clamp(u, 0, 1),
    y: clamp(1 - v, 0, 1),
  };
}

function createFabricMaterial(THREE, colorHex, roughness, extra = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(colorHex),
    roughness,
    metalness: 0.0,
    sheen: 0.42,
    sheenRoughness: 0.78,
    sheenColor: computeSheenColor(THREE, colorHex),
    bumpScale: 0.0085,
    ...extra,
  });
}

// ---------------------------------------------------------------------------
// Public Factory Export
// ---------------------------------------------------------------------------

/**
 * Creates a complete sculptural 3D Roblox R15 Oversized Streetwear Hoodie + Mannequin rig.
 *
 * @param {object} THREE - Three.js module namespace
 * @param {object} [textures] - Optional textures from texture-engine.js
 * @param {object} [options] - Colorway, roughness, hoodUp, showMannequin, wireframe options
 */
export function createRobloxHoodie(THREE, textures = {}, options = {}) {
  const state = { ...DEFAULT_OPTIONS, ...(options || {}) };
  const detailLevel = state.detailLevel === 'hd' ? 'hd' : 'ugc';
  const garmentType = GARMENT_META[state.garmentType] ? state.garmentType : 'hoodie';
  const hasHood = GARMENT_META[garmentType].hasHood;
  const isCloak = garmentType === 'cloak-hood' || garmentType === 'cloak';
  const isZipJacket = garmentType === 'jacket-hood' || garmentType === 'jacket';

  state.detailLevel = detailLevel;
  state.garmentType = garmentType;
  if (!hasHood) state.hoodUp = false;
  const detailCfg = DETAIL_PRESETS[detailLevel];

  // --- 1. Create PBR Materials ---
  const leftSleeveMat = createFabricMaterial(THREE, state.sleeveColor, state.fabricRoughness);
  const rightSleeveMat = createFabricMaterial(THREE, state.sleeveColor, state.fabricRoughness);

  const materials = {
    body: createFabricMaterial(THREE, state.bodyColor, state.fabricRoughness),
    frontPanel: createFabricMaterial(THREE, state.bodyColor, state.fabricRoughness),
    backPanel: createFabricMaterial(THREE, state.bodyColor, state.fabricRoughness),
    leftSleeve: leftSleeveMat,
    rightSleeve: rightSleeveMat,
    sleeve: leftSleeveMat, // Backwards-compatibility alias to leftSleeve
    rib: createFabricMaterial(THREE, state.ribColor, clamp(state.fabricRoughness + 0.04, 0, 1), {
      bumpScale: 0.011,
    }),
    lining: createFabricMaterial(THREE, state.liningColor, clamp(state.fabricRoughness + 0.03, 0, 1), {
      sheen: 0.36,
    }),
    drawstring: createFabricMaterial(
      THREE,
      state.drawstringColor,
      clamp(state.fabricRoughness + 0.06, 0, 1),
      { bumpScale: 0.012, sheen: 0.32 }
    ),
    aglet: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d4d8e2'),
      metalness: 0.88,
      roughness: 0.24,
    }),
    stitch: new THREE.MeshStandardMaterial({
      color: computeStitchColor(THREE, state.bodyColor),
      roughness: 0.72,
      metalness: 0.04,
    }),
    pocket: createFabricMaterial(THREE, state.pocketColor, state.fabricRoughness),
  };

  // Internal auxiliary materials (shadowed cavities & studio mannequin)
  const pocketInteriorMat = new THREE.MeshStandardMaterial({
    color: computeShadowFabricColor(THREE, state.pocketColor),
    roughness: 0.96,
    metalness: 0.0,
  });

  const mannequinClayMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#686e7d'),
    roughness: 0.48,
    metalness: 0.08,
  });

  const mannequinAccentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#414652'),
    roughness: 0.62,
    metalness: 0.10,
  });

  // Unique material list (no duplicate alias entry so dispose() never double-disposes)
  const allHoodieMaterials = [
    materials.body,
    materials.frontPanel,
    materials.backPanel,
    materials.leftSleeve,
    materials.rightSleeve,
    materials.rib,
    materials.lining,
    materials.drawstring,
    materials.aglet,
    materials.stitch,
    materials.pocket,
    pocketInteriorMat,
  ];

  // --- 2. Assemble 3D Garment Group (Cleanly Exportable to GLB/OBJ) ---
  const hoodieGroup = new THREE.Group();
  hoodieGroup.name = 'Roblox3DHoodie';

  // Sculpted Torso or Full-Length Flared A-Line Cloak Body Shell (Front +Z group 0, Back -Z group 1)
  const torsoGeo = isCloak
    ? buildCloakBodyGeometry(THREE, detailCfg)
    : buildTorsoGeometry(THREE, detailCfg);
  torsoGeo.computeBoundingBox();
  torsoGeo.computeBoundingSphere();
  const torsoMesh = new THREE.Mesh(torsoGeo, [
    materials.frontPanel,
    materials.backPanel,
  ]);
  torsoMesh.name = 'Hoodie_Torso';
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  torsoMesh.userData.stickerZonesByGroup = ['front', 'back'];
  hoodieGroup.add(torsoMesh);

  // Inner Neck Throat Liner
  const neckLinerMesh = new THREE.Mesh(buildNeckLinerGeometry(THREE, detailCfg), materials.lining);
  neckLinerMesh.name = 'Hoodie_NeckLiner';
  neckLinerMesh.receiveShadow = true;
  hoodieGroup.add(neckLinerMesh);

  let rightSleeve;
  let leftSleeve;
  let hoodDownGroup = null;
  let hoodUpGroup = null;

  if (isCloak) {
    // Full-Length Flared A-Line Cloak: NO waist rib, NO pockets, NO drawstrings!
    // Contrasting rolled inner skirt hem lining + wide open flared bell sleeves + full-length zipper trim!
    const hemLiningMesh = new THREE.Mesh(
      buildCloakHemLiningGeometry(THREE, detailCfg),
      materials.lining
    );
    hemLiningMesh.name = 'Hoodie_CloakHemLining';
    hemLiningMesh.castShadow = true;
    hemLiningMesh.receiveShadow = true;
    hoodieGroup.add(hemLiningMesh);

    const cloakZipper = buildCloakZipperGroup(
      THREE,
      materials.lining,
      materials.aglet,
      garmentType === 'cloak',
      detailCfg
    );
    hoodieGroup.add(cloakZipper);

    rightSleeve = buildCloakSleeveAssembly(THREE, -1, materials.rightSleeve, materials.lining, detailCfg);
    leftSleeve = buildCloakSleeveAssembly(THREE, 1, materials.leftSleeve, materials.lining, detailCfg);
    hoodieGroup.add(rightSleeve.group);
    hoodieGroup.add(leftSleeve.group);

    if (hasHood) {
      hoodDownGroup = buildHoodDownGroup(THREE, materials.body, materials.lining, materials.stitch, detailCfg);
      hoodUpGroup = buildHoodUpGroup(THREE, materials.body, materials.lining, materials.stitch, detailCfg, true);
      hoodieGroup.add(hoodDownGroup);
      hoodieGroup.add(hoodUpGroup);
    } else {
      const highCollarMesh = buildHighStandCollarMesh(
        THREE,
        materials.body,
        materials.lining,
        detailCfg
      );
      hoodieGroup.add(highCollarMesh);
    }
  } else {
    // Standard Streetwear Tops: Hoodie, Crewneck, Zip Hooded Jacket, Bomber Jacket
    const waistRibMesh = new THREE.Mesh(buildWaistRibGeometry(THREE, detailCfg), materials.rib);
    waistRibMesh.name = 'Hoodie_WaistRib';
    waistRibMesh.castShadow = true;
    waistRibMesh.receiveShadow = true;
    hoodieGroup.add(waistRibMesh);

    if (garmentType === 'hoodie') {
      const kangarooPocket = buildKangarooPocketGroup(
        THREE,
        materials.pocket,
        pocketInteriorMat,
        materials.stitch,
        detailCfg
      );
      hoodieGroup.add(kangarooPocket);
    } else if (isZipJacket) {
      const splitPockets = buildSplitPocketsGroup(
        THREE,
        materials.pocket,
        pocketInteriorMat,
        materials.stitch,
        detailCfg
      );
      hoodieGroup.add(splitPockets);

      const zipperGroup = buildZipperGroup(
        THREE,
        materials.rib,
        materials.aglet,
        garmentType === 'jacket',
        detailCfg
      );
      hoodieGroup.add(zipperGroup);
    }

    rightSleeve = buildSleeveAssembly(THREE, -1, materials.rightSleeve, materials.rib, materials.stitch, detailCfg);
    leftSleeve = buildSleeveAssembly(THREE, 1, materials.leftSleeve, materials.rib, materials.stitch, detailCfg);
    hoodieGroup.add(rightSleeve.group);
    hoodieGroup.add(leftSleeve.group);

    if (hasHood) {
      hoodDownGroup = buildHoodDownGroup(THREE, materials.body, materials.lining, materials.stitch, detailCfg);
      hoodUpGroup = buildHoodUpGroup(THREE, materials.body, materials.lining, materials.stitch, detailCfg, false);
      hoodieGroup.add(hoodDownGroup);
      hoodieGroup.add(hoodUpGroup);

      const drawstringsGroup = buildDrawstringsGroup(
        THREE,
        materials.drawstring,
        materials.aglet,
        pocketInteriorMat,
        detailCfg
      );
      hoodieGroup.add(drawstringsGroup);
    } else {
      const collarStyle = garmentType === 'jacket' ? 'bomber' : 'crewneck';
      const ribCollarMesh = buildRibCollarMesh(THREE, collarStyle, materials.rib, detailCfg);
      hoodieGroup.add(ribCollarMesh);
    }
  }

  // --- 3. Assemble Stylized Roblox R15 Mannequin ---
  const mannequinGroup = buildMannequinGroup(
    THREE,
    [rightSleeve.wristAnchor, leftSleeve.wristAnchor],
    mannequinClayMat,
    mannequinAccentMat
  );

  // --- 4. Root Assembly (Feet at y = 0, Facing +Z, Total Height ~2.31) ---
  const root = new THREE.Group();
  root.name = 'RobloxHoodieRoot';
  root.add(hoodieGroup);
  root.add(mannequinGroup);

  // --- 5. Interactive API Methods ---

  function setHoodUp(isUp) {
    if (!hasHood || !hoodDownGroup || !hoodUpGroup) {
      state.hoodUp = false;
      return;
    }
    state.hoodUp = Boolean(isUp);
    hoodUpGroup.visible = state.hoodUp;
    hoodDownGroup.visible = !state.hoodUp;
  }

  function setMannequinVisible(visible) {
    state.showMannequin = Boolean(visible);
    mannequinGroup.visible = state.showMannequin;
  }

  const wireframeListeners = new Set();

  function setWireframe(enabled) {
    state.wireframe = Boolean(enabled);
    for (const mat of allHoodieMaterials) {
      mat.wireframe = state.wireframe;
    }
    mannequinClayMat.wireframe = state.wireframe;
    mannequinAccentMat.wireframe = state.wireframe;
    for (const fn of wireframeListeners) {
      fn(state.wireframe);
    }
  }

  function onWireframeChange(listener) {
    if (typeof listener === 'function') {
      wireframeListeners.add(listener);
      listener(state.wireframe);
    }
    return () => wireframeListeners.delete(listener);
  }

  function applyTextures(newTextures, newOptions) {
    if (newOptions && typeof newOptions === 'object') {
      Object.assign(state, newOptions);
    }

    const tex = newTextures || {};
    const rough = clamp(Number(state.fabricRoughness ?? 0.82), 0.15, 1.0);

    // Configure wrapping cleanly: clamped front/back prints, wrapped-X/clamped-Y sleeves, tileable weaves
    const leftSleeveTex = tex.leftSleeveMap ?? tex.sleeveMap ?? null;
    const rightSleeveTex = tex.rightSleeveMap ?? tex.sleeveMap ?? null;

    configureTextureWrapping(THREE, tex.frontMap, false);
    configureTextureWrapping(THREE, tex.backMap, false);
    configureTextureWrapping(THREE, leftSleeveTex, 'sleeve');
    if (rightSleeveTex !== leftSleeveTex) {
      configureTextureWrapping(THREE, rightSleeveTex, 'sleeve');
    }
    configureTextureWrapping(THREE, tex.ribMap, true);
    configureTextureWrapping(THREE, tex.liningMap, true);
    configureTextureWrapping(THREE, tex.bumpMap, true);
    configureTextureWrapping(THREE, tex.roughnessMap, true);

    const bumpMap = tex.bumpMap || null;
    const roughnessMap = tex.roughnessMap || null;

    // When a diffuse CanvasTexture already carries the baked fabric color + graphic ink,
    // use white multiplier (0xffffff) so dark hues and bright ink colors stay accurate!
    const applyFabric = (mat, mapTex, colorHex, roughOffset = 0) => {
      mat.map = mapTex || null;
      mat.color.set(mapTex ? '#ffffff' : colorHex);
      mat.bumpMap = bumpMap;
      mat.roughnessMap = roughnessMap;
      mat.roughness = clamp(rough + roughOffset, 0.15, 1.0);
      if (mat.sheenColor) {
        mat.sheenColor.copy(computeSheenColor(THREE, colorHex));
      }
      mat.needsUpdate = true;
    };

    applyFabric(materials.frontPanel, tex.frontMap, state.bodyColor, 0);
    applyFabric(materials.backPanel, tex.backMap, state.bodyColor, 0);
    applyFabric(materials.body, null, state.bodyColor, 0);
    applyFabric(materials.pocket, null, state.pocketColor, 0);
    applyFabric(materials.leftSleeve, leftSleeveTex, state.sleeveColor, 0);
    applyFabric(materials.rightSleeve, rightSleeveTex, state.sleeveColor, 0);
    applyFabric(materials.rib, tex.ribMap, state.ribColor, 0.04);
    applyFabric(materials.lining, tex.liningMap, state.liningColor, 0.03);
    applyFabric(materials.drawstring, null, state.drawstringColor, 0.06);

    materials.stitch.color.copy(computeStitchColor(THREE, state.bodyColor));
    materials.stitch.needsUpdate = true;

    pocketInteriorMat.color.copy(computeShadowFabricColor(THREE, state.pocketColor));
    pocketInteriorMat.needsUpdate = true;

    if (newOptions && 'hoodUp' in newOptions) {
      setHoodUp(newOptions.hoodUp);
    }
    if (newOptions && 'showMannequin' in newOptions) {
      setMannequinVisible(newOptions.showMannequin);
    }
    if (newOptions && 'wireframe' in newOptions) {
      setWireframe(newOptions.wireframe);
    }
  }

  function dispose() {
    const disposedGeos = new Set();
    root.traverse((obj) => {
      if (obj.isMesh && obj.geometry && !disposedGeos.has(obj.geometry)) {
        obj.geometry.dispose();
        disposedGeos.add(obj.geometry);
      }
    });
    for (const mat of allHoodieMaterials) {
      mat.dispose();
    }
    mannequinClayMat.dispose();
    mannequinAccentMat.dispose();
  }

  // Apply initial state & textures
  applyTextures(textures, state);
  setHoodUp(state.hoodUp);
  setMannequinVisible(state.showMannequin);
  setWireframe(state.wireframe);

  function countGeometryTriangles(geo) {
    if (!geo) return 0;
    if (geo.index) {
      const idxCount = typeof geo.index.count === 'number' ? geo.index.count : geo.index.array.length;
      return Math.floor(idxCount / 3);
    }
    if (geo.attributes && geo.attributes.position) {
      return Math.floor(geo.attributes.position.count / 3);
    }
    return 0;
  }

  /**
   * Returns exact triangle count of ONLY the currently visible hoodie meshes
   * (excluding hidden hood state and excluding mannequin/cages/helpers).
   */
  function getHoodieTriangleCount() {
    let tris = 0;
    function walk(node) {
      if (!node || !node.visible) return;
      if (node.isMesh && node.geometry) {
        tris += countGeometryTriangles(node.geometry);
      }
      if (node.children) {
        for (let i = 0; i < node.children.length; i++) {
          walk(node.children[i]);
        }
      }
    }
    walk(hoodieGroup);
    return tris;
  }

  return {
    root,
    hoodieGroup,
    hoodDownGroup,
    hoodUpGroup,
    mannequinGroup,
    materials,
    detailLevel,
    garmentType,
    hasHood,
    getHoodieTriangleCount,
    setHoodUp,
    setMannequinVisible,
    setWireframe,
    onWireframeChange,
    applyTextures,
    dispose,
  };
}
