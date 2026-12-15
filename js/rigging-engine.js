/**
 * Roblox 3D Hoodie Studio — R15 Auto-Rigging, Skinning, Weight Heatmap,
 * Roblox Layered Clothing Cages, Manual Bone Editor & Live Pose Engine
 *
 * Exports:
 *   R15_BONE_DEFINITIONS
 *   POSE_PRESETS
 *   createHoodieRig(THREE, hoodieAsset, options)
 *
 * Coordinate convention (matching hoodie-geometry.js):
 *   Floor y = 0, facing +Z, anatomical Left = +X, anatomical Right = -X.
 */

import { evalTorsoSurface } from './hoodie-geometry.js';

// ---------------------------------------------------------------------------
// Public Constants — Roblox R15 Upper-Body Skeleton & Pose Presets
// ---------------------------------------------------------------------------

export const R15_BONE_DEFINITIONS = [
  {
    name: 'LowerTorso',
    parent: null,
    position: [0.0, 0.96, 0.0],
    defaultPosition: [0.0, 0.96, 0.0],
    labelTh: 'ลำตัวล่าง',
    mirror: null,
    color: '#64748b',
  },
  {
    name: 'UpperTorso',
    parent: 'LowerTorso',
    position: [0.0, 1.32, 0.0],
    defaultPosition: [0.0, 1.32, 0.0],
    labelTh: 'ลำตัวบน / อก',
    mirror: null,
    color: '#6366f1',
  },
  {
    name: 'Head',
    parent: 'UpperTorso',
    position: [0.0, 1.72, 0.0],
    defaultPosition: [0.0, 1.72, 0.0],
    labelTh: 'ศีรษะ / ฮู้ด',
    mirror: null,
    color: '#a855f7',
  },
  {
    name: 'LeftUpperArm',
    parent: 'UpperTorso',
    position: [0.445, 1.435, -0.01],
    defaultPosition: [0.445, 1.435, -0.01],
    labelTh: 'ไหล่ / ต้นแขนซ้าย',
    mirror: 'RightUpperArm',
    color: '#06b6d4',
  },
  {
    name: 'LeftLowerArm',
    parent: 'LeftUpperArm',
    position: [0.586, 1.152, -0.018],
    defaultPosition: [0.586, 1.152, -0.018],
    labelTh: 'ศอกซ้าย',
    mirror: 'RightLowerArm',
    color: '#10b981',
  },
  {
    name: 'LeftHand',
    parent: 'LeftLowerArm',
    position: [0.638, 0.845, 0.032],
    defaultPosition: [0.638, 0.845, 0.032],
    labelTh: 'ข้อมือซ้าย',
    mirror: 'RightHand',
    color: '#84cc16',
  },
  {
    name: 'RightUpperArm',
    parent: 'UpperTorso',
    position: [-0.445, 1.435, -0.01],
    defaultPosition: [-0.445, 1.435, -0.01],
    labelTh: 'ไหล่ / ต้นแขนขวา',
    mirror: 'LeftUpperArm',
    color: '#f59e0b',
  },
  {
    name: 'RightLowerArm',
    parent: 'RightUpperArm',
    position: [-0.586, 1.152, -0.018],
    defaultPosition: [-0.586, 1.152, -0.018],
    labelTh: 'ศอกขวา',
    mirror: 'LeftLowerArm',
    color: '#f97316',
  },
  {
    name: 'RightHand',
    parent: 'RightLowerArm',
    position: [-0.638, 0.845, 0.032],
    defaultPosition: [-0.638, 0.845, 0.032],
    labelTh: 'ข้อมือขวา',
    mirror: 'LeftHand',
    color: '#ef4444',
  },
];

export const POSE_PRESETS = [
  { id: 'bind', name: 'Bind Pose', nameTh: 'ท่ายืนปกติ', animated: false },
  { id: 'walk', name: 'Walk Cycle', nameTh: 'ทดสอบเดิน', animated: true },
  { id: 'wave', name: 'Wave', nameTh: 'ทดสอบโบกมือ', animated: true },
  { id: 'tpose', name: 'T-Pose', nameTh: 'ท่า T-Pose', animated: false },
  { id: 'arms-up', name: 'Arms Up', nameTh: 'ยกแขนขึ้น', animated: false },
];

const BONE_INDEX = Object.fromEntries(R15_BONE_DEFINITIONS.map((d, idx) => [d.name, idx]));

// ---------------------------------------------------------------------------
// Math & Skinning Helpers
// ---------------------------------------------------------------------------

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(e0, e1, x) {
  if (Math.abs(e1 - e0) < 1e-6) return x < e0 ? 0 : 1;
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Projects point (px, py, pz) onto segment A -> B and returns:
 *   t: unclamped scalar projection along AB (0 at A, 1 at B)
 *   tClamped: clamped [0, 1]
 *   dist: perpendicular distance to clamped segment
 */
function projectOntoSegment(px, py, pz, ax, ay, az, bx, by, bz) {
  const abx = bx - ax;
  const aby = by - ay;
  const abz = bz - az;
  const lenSq = abx * abx + aby * aby + abz * abz;
  if (lenSq < 1e-8) {
    return { t: 0, tClamped: 0, dist: Math.hypot(px - ax, py - ay, pz - az) };
  }
  const apx = px - ax;
  const apy = py - ay;
  const apz = pz - az;
  const t = (apx * abx + apy * aby + apz * abz) / lenSq;
  const tc = clamp(t, 0, 1);
  const cx = ax + abx * tc;
  const cy = ay + aby * tc;
  const cz = az + abz * tc;
  return { t, tClamped: tc, dist: Math.hypot(px - cx, py - cy, pz - cz) };
}

/**
 * Classifies a mesh name into an anatomical rigging zone so sleeves never pull
 * torso waist vertices and torso folds stay crisp while arms bend smoothly.
 */
function classifyMeshZone(name) {
  const n = name || '';
  if (n.includes('HoodUp_CollarBase')) return 'collar';
  if (n.includes('HoodUp')) return 'hood_up';
  if (
    n.includes('HoodDown') ||
    n.includes('NeckLiner') ||
    n.includes('CrewneckCollar') ||
    n.includes('BomberCollar') ||
    n.includes('HighCollar')
  ) {
    return 'collar';
  }
  if (n.includes('CloakHemLining')) return 'cloak_skirt';
  if (n.includes('ZipperSlider') || n.includes('ZipperPull')) return 'zipper_pull';
  if (n.includes('Zipper')) return 'zipper';
  if (n.includes('Drawstring') || n.includes('Grommet') || n.includes('Aglet')) return 'drawstring';
  if (n.includes('SleeveLining_L') || n.includes('Cuff_L')) return 'cuff_left';
  if (n.includes('SleeveLining_R') || n.includes('Cuff_R')) return 'cuff_right';
  if (n.includes('Sleeve_L') || n.includes('ShoulderSeam_L')) return 'sleeve_left';
  if (n.includes('Sleeve_R') || n.includes('ShoulderSeam_R')) return 'sleeve_right';
  if (n.includes('WaistRib')) return 'waist_rib';
  if (
    n.includes('KangarooPocket') ||
    n.includes('SplitPocket') ||
    n.includes('PocketStitch') ||
    n.includes('PocketBind')
  ) {
    return 'pocket';
  }
  if (n.includes('Torso') && n.startsWith('Hoodie_')) return 'torso';
  if (n === 'Hoodie_InnerCage' || n === 'Hoodie_OuterCage') return 'cage';

  // Mannequin upper-body & hand parts (legs & shoes remain planted static at y = 0)
  if (n === 'Mannequin_Head') return 'mannequin_head';
  if (n === 'Mannequin_Neck') return 'mannequin_neck';
  if (n === 'Mannequin_InnerTorso' || n === 'Mannequin_Pelvis') return 'mannequin_torso';
  if (n === 'Mannequin_HandBlock_L' || n === 'Mannequin_Thumb_L') return 'mannequin_hand_left';
  if (n === 'Mannequin_HandBlock_R' || n === 'Mannequin_Thumb_R') return 'mannequin_hand_right';
  if (n === 'Mannequin_Wrist_L') return 'mannequin_wrist_left';
  if (n === 'Mannequin_Wrist_R') return 'mannequin_wrist_right';
  return 'static';
}

/**
 * Packs up to 4 (boneIndex, weight) pairs into sorted, strictly normalized arrays
 * (sum === 1.0, zero NaNs).
 */
function packWeights(rawPairs, outIndices, outWeights, offset4) {
  // Merge duplicate bone indices
  const accum = new Float32Array(R15_BONE_DEFINITIONS.length);
  for (let k = 0; k < rawPairs.length; k++) {
    const idx = rawPairs[k][0];
    const w = rawPairs[k][1];
    if (Number.isFinite(w) && w > 1e-6) {
      accum[idx] += w;
    }
  }

  // Extract top 4 influences
  const pairs = [];
  for (let b = 0; b < accum.length; b++) {
    if (accum[b] > 1e-6) {
      pairs.push([b, accum[b]]);
    }
  }
  pairs.sort((a, b) => b[1] - a[1]);

  if (pairs.length === 0) {
    outIndices[offset4] = BONE_INDEX.UpperTorso;
    outIndices[offset4 + 1] = 0;
    outIndices[offset4 + 2] = 0;
    outIndices[offset4 + 3] = 0;
    outWeights[offset4] = 1.0;
    outWeights[offset4 + 1] = 0;
    outWeights[offset4 + 2] = 0;
    outWeights[offset4 + 3] = 0;
    return;
  }

  const count = Math.min(4, pairs.length);
  let sum = 0;
  for (let k = 0; k < count; k++) sum += pairs[k][1];
  const invSum = sum > 1e-8 ? 1.0 / sum : 1.0;

  let running = 0;
  for (let k = 0; k < 4; k++) {
    if (k < count) {
      outIndices[offset4 + k] = pairs[k][0];
      const val = k === count - 1 ? Math.max(0, 1.0 - running) : pairs[k][1] * invSum;
      outWeights[offset4 + k] = val;
      running += val;
    } else {
      outIndices[offset4 + k] = 0;
      outWeights[offset4 + k] = 0;
    }
  }
}

/**
 * Evaluates anatomical R15 skin weights for a single vertex in root bind space,
 * dynamically adapting to the current bone positions and smoothness ∈ [0.1, 1.0].
 */
function computeVertexWeightsForZone(zone, px, py, pz, bp, smoothness) {
  const sm = clamp(smoothness, 0.1, 1.0);
  const bLower = bp.LowerTorso;
  const bUpper = bp.UpperTorso;
  const bHead = bp.Head;

  // Spine vertical blend factor (0 = LowerTorso, 1 = UpperTorso)
  const spineMidY = 0.5 * (bLower.y + bUpper.y);
  const spineHalfSpan = Math.max(0.08, (bUpper.y - bLower.y) * lerp(0.35, 0.78, sm));
  const spineUpperT = smoothstep(spineMidY - spineHalfSpan, spineMidY + spineHalfSpan, py);

  switch (zone) {
    case 'cloak_skirt': {
      return [[BONE_INDEX.LowerTorso, 1.0]];
    }

    case 'waist_rib': {
      const upperW = smoothstep(bLower.y - 0.02, bLower.y + 0.14, py) * lerp(0.06, 0.22, sm);
      return [
        [BONE_INDEX.LowerTorso, 1.0 - upperW],
        [BONE_INDEX.UpperTorso, upperW],
      ];
    }

    case 'pocket':
    case 'zipper':
    case 'mannequin_torso': {
      return [
        [BONE_INDEX.LowerTorso, 1.0 - spineUpperT],
        [BONE_INDEX.UpperTorso, spineUpperT],
      ];
    }

    case 'zipper_pull': {
      return [[BONE_INDEX.UpperTorso, 1.0]];
    }

    case 'torso': {
      // Primary smooth LowerTorso <-> UpperTorso spine gradient
      let wLower = 1.0 - spineUpperT;
      let wUpper = spineUpperT;
      let wArm = 0;
      let armBoneIdx = px >= 0 ? BONE_INDEX.LeftUpperArm : BONE_INDEX.RightUpperArm;

      // Subtle anatomical shoulder-cap blend ONLY on upper outer shoulder flank
      // so lifting arms to T-Pose / Arms Up transitions smoothly without pulling waist/prints!
      const bSh = px >= 0 ? bp.LeftUpperArm : bp.RightUpperArm;
      const shXAbs = Math.max(0.28, Math.abs(bSh.x));
      const xStart = shXAbs - lerp(0.09, 0.16, sm);
      const xEnd = shXAbs + 0.05;
      const horizMask = smoothstep(xStart, xEnd, Math.abs(px));
      const vertMask = smoothstep(bSh.y - lerp(0.11, 0.18, sm), bSh.y + 0.04, py);
      const neckRelease = 1.0 - smoothstep(bHead.y - 0.14, bHead.y - 0.03, py) * (1.0 - smoothstep(0.22, 0.36, Math.abs(px)));
      wArm = horizMask * vertMask * neckRelease * lerp(0.30, 0.46, sm);

      const spineScale = 1.0 - wArm;
      const out = [
        [BONE_INDEX.LowerTorso, wLower * spineScale],
        [BONE_INDEX.UpperTorso, wUpper * spineScale],
      ];
      if (wArm > 1e-4) out.push([armBoneIdx, wArm]);
      return out;
    }

    case 'drawstring': {
      const lowerW = (1.0 - smoothstep(bUpper.y - 0.14, bUpper.y + 0.12, py)) * 0.25;
      return [
        [BONE_INDEX.UpperTorso, 1.0 - lowerW],
        [BONE_INDEX.LowerTorso, lowerW],
      ];
    }

    case 'collar': {
      // Resting hood-down & neck collar stay anchored to UpperTorso with subtle nape follow
      const headW = smoothstep(bHead.y - 0.04, bHead.y + 0.08, py) * lerp(0.06, 0.18, sm);
      return [
        [BONE_INDEX.UpperTorso, 1.0 - headW],
        [BONE_INDEX.Head, headW],
      ];
    }

    case 'hood_up': {
      // Lower collar skirt blends to UpperTorso; enveloping head shell tracks Head cleanly!
      const transHalf = lerp(0.045, 0.11, sm);
      const headT = smoothstep(bHead.y - 0.03 - transHalf * 0.5, bHead.y + 0.07 + transHalf, py);
      return [
        [BONE_INDEX.UpperTorso, 1.0 - headT],
        [BONE_INDEX.Head, headT],
      ];
    }

    case 'sleeve_left':
    case 'sleeve_right':
    case 'cuff_left':
    case 'cuff_right': {
      const isLeft = zone.endsWith('_left');
      const bSh = isLeft ? bp.LeftUpperArm : bp.RightUpperArm;
      const bEl = isLeft ? bp.LeftLowerArm : bp.RightLowerArm;
      const bWr = isLeft ? bp.LeftHand : bp.RightHand;

      const idxUpperArm = isLeft ? BONE_INDEX.LeftUpperArm : BONE_INDEX.RightUpperArm;
      const idxLowerArm = isLeft ? BONE_INDEX.LeftLowerArm : BONE_INDEX.RightLowerArm;
      const idxHand = isLeft ? BONE_INDEX.LeftHand : BONE_INDEX.RightHand;

      // 1. Shoulder-to-Torso inner anchor blend (prevents inner sleeve cap from ever poking out!)
      const projRoot = projectOntoSegment(
        px, py, pz,
        bUpper.x, bSh.y, bSh.z,
        bSh.x, bSh.y, bSh.z
      );
      const shSpread = lerp(0.09, 0.24, sm);
      const armEngage = smoothstep(1.0 - shSpread * 1.4, 1.0 + shSpread * 0.75, projRoot.t);
      const wTorso = zone.startsWith('cuff_') ? 0.0 : (1.0 - armEngage) * 0.90;

      // 2. Projection along UpperArm (shoulder -> elbow) and LowerArm (elbow -> wrist)
      const projUp = projectOntoSegment(px, py, pz, bSh.x, bSh.y, bSh.z, bEl.x, bEl.y, bEl.z);
      const projLo = projectOntoSegment(px, py, pz, bEl.x, bEl.y, bEl.z, bWr.x, bWr.y, bWr.z);

      // Continuous signed coordinate along the arm (0 = shoulder, 1 = elbow, 2 = wrist)
      let armParam;
      if (projUp.t <= 1.0 && projLo.t <= 0.0) {
        armParam = clamp(projUp.t, 0.0, 1.0);
      } else if (projLo.t >= 0.0 && projUp.t >= 1.0) {
        armParam = 1.0 + clamp(projLo.t, 0.0, 1.25);
      } else {
        // Near elbow bend: choose whichever segment is closer
        armParam = projUp.dist <= projLo.dist ? clamp(projUp.t, 0.0, 1.0) : 1.0 + clamp(projLo.t, 0.0, 1.25);
      }

      // Smooth elbow bend transition width driven by smoothness
      const elbowHalf = lerp(0.12, 0.34, sm);
      const elbowT = smoothstep(1.0 - elbowHalf, 1.0 + elbowHalf, armParam);

      // Smooth wrist cuff transition into Hand bone near wrist cuff mouth
      const wristStart = zone.startsWith('cuff_') ? 1.62 : 1.78;
      const wristEnd = 2.08;
      const wristT = smoothstep(wristStart, wristEnd, armParam) * (zone.startsWith('cuff_') ? 0.85 : 0.35);

      const rem = 1.0 - wTorso;
      const wUpperArm = rem * (1.0 - elbowT);
      const wForearmTotal = rem * elbowT;
      const wLowerArm = wForearmTotal * (1.0 - wristT);
      const wHand = wForearmTotal * wristT;

      return [
        [BONE_INDEX.UpperTorso, wTorso],
        [idxUpperArm, wUpperArm],
        [idxLowerArm, wLowerArm],
        [idxHand, wHand],
      ];
    }

    case 'cage': {
      // Cage blends cleanly: arms if clearly outside torso flank, otherwise torso spine
      const bSh = px >= 0 ? bp.LeftUpperArm : bp.RightUpperArm;
      const isArmRegion = Math.abs(px) > Math.abs(bSh.x) + 0.025 && py < bSh.y + 0.14;
      if (isArmRegion) {
        return computeVertexWeightsForZone(
          px >= 0 ? 'sleeve_left' : 'sleeve_right',
          px, py, pz, bp, smoothness
        );
      }
      return computeVertexWeightsForZone('torso', px, py, pz, bp, smoothness);
    }

    case 'mannequin_head':
      return [[BONE_INDEX.Head, 1.0]];

    case 'mannequin_neck': {
      const t = smoothstep(bHead.y - 0.10, bHead.y + 0.02, py);
      return [
        [BONE_INDEX.UpperTorso, 1.0 - t],
        [BONE_INDEX.Head, t],
      ];
    }

    case 'mannequin_hand_left':
      return [[BONE_INDEX.LeftHand, 1.0]];

    case 'mannequin_hand_right':
      return [[BONE_INDEX.RightHand, 1.0]];

    case 'mannequin_wrist_left': {
      const t = smoothstep(bp.LeftHand.y + 0.045, bp.LeftHand.y - 0.015, py);
      return [
        [BONE_INDEX.LeftLowerArm, 1.0 - t],
        [BONE_INDEX.LeftHand, t],
      ];
    }

    case 'mannequin_wrist_right': {
      const t = smoothstep(bp.RightHand.y + 0.045, bp.RightHand.y - 0.015, py);
      return [
        [BONE_INDEX.RightLowerArm, 1.0 - t],
        [BONE_INDEX.RightHand, t],
      ];
    }

    default:
      return [[BONE_INDEX.UpperTorso, 1.0]];
  }
}

/**
 * Computes and writes skinIndex & skinWeight BufferAttributes onto a geometry.
 */
function applySkinAttributes(THREE, geometry, zone, bindPositions, smoothness) {
  const posAttr = geometry.attributes.position;
  const vCount = posAttr.count;

  let skinIdxAttr = geometry.attributes.skinIndex;
  let skinWgtAttr = geometry.attributes.skinWeight;

  const indices =
    skinIdxAttr && skinIdxAttr.count === vCount
      ? skinIdxAttr.array
      : new Uint16Array(vCount * 4);
  const weights =
    skinWgtAttr && skinWgtAttr.count === vCount
      ? skinWgtAttr.array
      : new Float32Array(vCount * 4);

  for (let i = 0; i < vCount; i++) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    const pz = posAttr.getZ(i);
    const raw = computeVertexWeightsForZone(zone, px, py, pz, bindPositions, smoothness);
    packWeights(raw, indices, weights, i * 4);
  }

  if (!skinIdxAttr || skinIdxAttr.count !== vCount) {
    geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(indices, 4));
    geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
  } else {
    skinIdxAttr.needsUpdate = true;
    skinWgtAttr.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------
// Weight Heatmap Color Mapping (Blender Weight Paint Spectrum)
// ---------------------------------------------------------------------------

/**
 * Maps scalar weight w ∈ [0, 1] to classic Blender Weight Paint RGB:
 *   0.00 deep navy -> 0.25 cyan -> 0.50 green -> 0.75 yellow -> 1.00 red
 */
function weightToHeatRGB(w) {
  const t = clamp(w, 0, 1);
  if (t < 0.25) {
    const f = t / 0.25;
    return [lerp(0.05, 0.03, f), lerp(0.12, 0.72, f), lerp(0.45, 0.88, f)];
  }
  if (t < 0.50) {
    const f = (t - 0.25) / 0.25;
    return [lerp(0.03, 0.14, f), lerp(0.72, 0.82, f), lerp(0.88, 0.36, f)];
  }
  if (t < 0.75) {
    const f = (t - 0.50) / 0.25;
    return [lerp(0.14, 0.98, f), lerp(0.82, 0.82, f), lerp(0.36, 0.08, f)];
  }
  const f = (t - 0.75) / 0.25;
  return [lerp(0.98, 0.96, f), lerp(0.82, 0.22, f), lerp(0.08, 0.20, f)];
}

function updateHeatmapVertexColors(THREE, geometry, boneName, boneRgbLookup) {
  const skinIdx = geometry.attributes.skinIndex;
  const skinWgt = geometry.attributes.skinWeight;
  if (!skinIdx || !skinWgt) return;

  const vCount = skinIdx.count;
  let colAttr = geometry.attributes.color;
  const arr =
    colAttr && colAttr.count === vCount ? colAttr.array : new Float32Array(vCount * 3);

  const isAll = !boneName || boneName === 'all' || !(boneName in BONE_INDEX);
  const targetIdx = isAll ? -1 : BONE_INDEX[boneName];

  for (let i = 0; i < vCount; i++) {
    const o4 = i * 4;
    const o3 = i * 3;
    if (isAll) {
      let r = 0;
      let g = 0;
      let b = 0;
      for (let k = 0; k < 4; k++) {
        const w = skinWgt.array[o4 + k];
        if (w > 1e-4) {
          const rgb = boneRgbLookup[skinIdx.array[o4 + k]] || [0.5, 0.5, 0.5];
          r += rgb[0] * w;
          g += rgb[1] * w;
          b += rgb[2] * w;
        }
      }
      arr[o3] = r;
      arr[o3 + 1] = g;
      arr[o3 + 2] = b;
    } else {
      let wSum = 0;
      for (let k = 0; k < 4; k++) {
        if (skinIdx.array[o4 + k] === targetIdx) {
          wSum += skinWgt.array[o4 + k];
        }
      }
      const [r, g, b] = weightToHeatRGB(wSum);
      arr[o3] = r;
      arr[o3 + 1] = g;
      arr[o3 + 2] = b;
    }
  }

  if (!colAttr || colAttr.count !== vCount) {
    geometry.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  } else {
    colAttr.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------
// Roblox Layered Clothing Cage Mesh Generator (InnerCage & OuterCage)
// ---------------------------------------------------------------------------

/**
 * Builds a clean, low-poly Roblox Layered Clothing Cage geometry (torso + sleeves)
 * either inset slightly inside the hoodie (`scaleOffset < 0`) or inflated outside (`scaleOffset > 0`).
 */
function buildLayeredClothingCageGeometry(THREE, scaleOffset) {
  const positions = [];
  const indices = [];

  // 1. Torso cage shell (y = 0.87 -> 1.68)
  const tNu = 20;
  const tNv = 12;
  const tStart = 0;
  const radialScale = 1.0 + scaleOffset;

  for (let j = 0; j <= tNv; j++) {
    const vf = j / tNv;
    for (let i = 0; i <= tNu; i++) {
      const uf = i / tNu;
      const theta = (1 - uf) * Math.PI * 2;
      const pt = evalTorsoSurface(theta, vf);
      // Extend cage slightly down to cover waist rib (y = 0.86)
      const yBase = vf < 0.12 ? lerp(0.865, pt.y, vf / 0.12) : pt.y;
      const yAdj = yBase + (vf > 0.82 ? scaleOffset * 0.22 : 0);
      positions.push(pt.x * radialScale, yAdj, pt.z * radialScale);
    }
  }

  const tStride = tNu + 1;
  for (let j = 0; j < tNv; j++) {
    for (let i = 0; i < tNu; i++) {
      const a = tStart + j * tStride + i;
      const b = a + 1;
      const c = tStart + (j + 1) * tStride + i;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  // 2. Left & Right sleeve cage tubes matching our exact sleeve rollover curve
  const sNu = 12;
  const sNv = 10;
  for (const side of [-1, 1]) {
    const sStart = positions.length / 3;
    const pts = [
      new THREE.Vector3(side * 0.34, 1.445, -0.008),
      new THREE.Vector3(side * 0.48, 1.402, -0.010),
      new THREE.Vector3(side * 0.56, 1.265, -0.016),
      new THREE.Vector3(side * 0.59, 1.135, -0.018),
      new THREE.Vector3(side * 0.62, 0.965, 0.012),
      new THREE.Vector3(side * 0.642, 0.825, 0.035),
    ];
    const curve = new THREE.CatmullRomCurve3(pts);
    let B = new THREE.Vector3(0, 0, 1);

    for (let j = 0; j <= sNv; j++) {
      const t = j / sNv;
      const cPt = curve.getPoint(t);
      const T = curve.getTangent(t).normalize();
      B = B.clone().addScaledVector(T, -B.dot(T)).normalize();
      const N = new THREE.Vector3().crossVectors(B, T).normalize();

      const baseR = t < 0.78 ? lerp(0.145, 0.136, t / 0.78) : lerp(0.136, 0.086, (t - 0.78) / 0.22);
      const r = baseR * (1.0 + scaleOffset * 1.15);

      for (let i = 0; i <= sNu; i++) {
        const phi = (i / sNu) * Math.PI * 2;
        const dn = Math.cos(phi) * r;
        const db = Math.sin(phi) * r * 1.04;
        positions.push(
          cPt.x + N.x * dn + B.x * db,
          cPt.y + N.y * dn + B.y * db,
          cPt.z + N.z * dn + B.z * db
        );
      }
    }

    const sStride = sNu + 1;
    for (let j = 0; j < sNv; j++) {
      for (let i = 0; i < sNu; i++) {
        const a = sStart + j * sStride + i;
        const b = a + 1;
        const c = sStart + (j + 1) * sStride + i;
        const d = c + 1;
        indices.push(a, b, d, a, d, c);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// Pose Evaluators (Right-handed: +X Left, +Y Up, +Z Front)
// ---------------------------------------------------------------------------

function evaluatePresetPose(poseId, elapsed) {
  const rots = {};
  const rootPosOffset = { x: 0, y: 0, z: 0 };

  switch (poseId) {
    case 'tpose':
      rots.LeftUpperArm = { x: 0, y: 0, z: 1.34 };
      rots.RightUpperArm = { x: 0, y: 0, z: -1.34 };
      rots.LeftLowerArm = { x: 0, y: 0, z: 0.04 };
      rots.RightLowerArm = { x: 0, y: 0, z: -0.04 };
      break;

    case 'arms-up':
      rots.UpperTorso = { x: -0.05, y: 0, z: 0 };
      rots.Head = { x: -0.08, y: 0, z: 0 };
      // Because Euler XYZ applies Rz first (lifting arm toward +Y), positive Rx tilts raised arms forward (+Z)
      rots.LeftUpperArm = { x: 0.16, y: -0.06, z: 2.34 };
      rots.RightUpperArm = { x: 0.16, y: 0.06, z: -2.34 };
      rots.LeftLowerArm = { x: 0.12, y: 0, z: 0.14 };
      rots.RightLowerArm = { x: 0.12, y: 0, z: -0.14 };
      break;

    case 'walk': {
      const w = elapsed * 3.6;
      const s = Math.sin(w);
      const c = Math.cos(w);
      rootPosOffset.y = Math.abs(s) * 0.012;
      rots.LowerTorso = { x: 0.02, y: s * 0.055, z: -s * 0.018 };
      rots.UpperTorso = { x: 0.035 + Math.abs(c) * 0.018, y: -s * 0.11, z: s * 0.028 };
      rots.Head = { x: -0.03 + c * 0.025, y: s * 0.065, z: -s * 0.015 };
      // Negative X rotation swings a hanging arm forward (+Z)
      rots.LeftUpperArm = { x: -s * 0.44, y: 0, z: 0.08 + Math.max(0, s) * 0.06 };
      rots.LeftLowerArm = { x: -0.16 - Math.max(0, s) * 0.42, y: 0, z: 0.02 };
      rots.LeftHand = { x: -0.05 - s * 0.08, y: 0, z: 0 };
      rots.RightUpperArm = { x: s * 0.44, y: 0, z: -0.08 - Math.max(0, -s) * 0.06 };
      rots.RightLowerArm = { x: -0.16 - Math.max(0, -s) * 0.42, y: 0, z: -0.02 };
      rots.RightHand = { x: -0.05 + s * 0.08, y: 0, z: 0 };
      break;
    }

    case 'wave': {
      const waveOsc = Math.sin(elapsed * 5.2);
      const breath = Math.sin(elapsed * 2.4);
      rots.UpperTorso = { x: -0.02, y: 0.08, z: -0.06 };
      rots.Head = { x: -0.04 + breath * 0.03, y: -0.06, z: 0.08 };
      // Positive Rx tilts the lifted Left arm gently forward (+Z) toward the camera for a natural wave
      rots.LeftUpperArm = { x: 0.24, y: -0.10, z: 2.02 };
      rots.LeftLowerArm = { x: 0.16, y: 0.04, z: 0.44 + waveOsc * 0.34 };
      rots.LeftHand = { x: 0, y: 0, z: waveOsc * 0.22 };
      rots.RightUpperArm = { x: -0.06, y: 0, z: -0.10 };
      rots.RightLowerArm = { x: -0.18, y: 0, z: -0.02 };
      break;
    }

    case 'bind':
    default:
      break;
  }

  return { rots, rootPosOffset };
}

// ---------------------------------------------------------------------------
// Public Rig Factory: createHoodieRig(THREE, hoodieAsset, options)
// ---------------------------------------------------------------------------

export function createHoodieRig(THREE, hoodieAsset, options = {}) {
  const {
    smoothness: initialSmoothness = 0.55,
    showBones: initialShowBones = false,
    showCage: initialShowCage = false,
    rigEnabled: initialRigEnabled = true,
    mirror: initialMirror = true,
  } = options || {};

  const { root, hoodieGroup, mannequinGroup } = hoodieAsset;
  const hoodDownGroup =
    hoodieAsset.hoodDownGroup || hoodieGroup.getObjectByName('Hoodie_HoodDownGroup');
  const hoodUpGroup =
    hoodieAsset.hoodUpGroup || hoodieGroup.getObjectByName('Hoodie_HoodUpGroup');

  let currentSmoothness = clamp(Number(initialSmoothness) || 0.55, 0.1, 1.0);
  let rigEnabled = Boolean(initialRigEnabled);
  let mirrorEnabled = Boolean(initialMirror);
  let activePose = 'bind';
  let lastElapsed = 0;
  let heatmapEnabled = false;
  let heatmapBoneName = 'all';
  let selectedBoneName = null;

  const manualRotations = {};
  const bindPositions = {};
  const bones = {};
  const boneArray = [];
  const boneRgbLookup = [];

  // --- 1. Build Roblox R15 Bone Hierarchy ---
  for (const def of R15_BONE_DEFINITIONS) {
    const b = new THREE.Bone();
    b.name = def.name;
    bones[def.name] = b;
    boneArray.push(b);
    bindPositions[def.name] = new THREE.Vector3(...def.position);
    manualRotations[def.name] = { x: 0, y: 0, z: 0 };

    const c = new THREE.Color(def.color);
    boneRgbLookup.push([c.r, c.g, c.b]);
  }

  for (const def of R15_BONE_DEFINITIONS) {
    const b = bones[def.name];
    if (def.parent && bones[def.parent]) {
      bones[def.parent].add(b);
    }
  }

  const rootBone = bones.LowerTorso;
  root.add(rootBone);

  function syncBonesToBindPose() {
    for (const def of R15_BONE_DEFINITIONS) {
      const b = bones[def.name];
      b.rotation.set(0, 0, 0);
      b.scale.set(1, 1, 1);
      if (def.parent && bindPositions[def.parent]) {
        b.position.copy(bindPositions[def.name]).sub(bindPositions[def.parent]);
      } else {
        b.position.copy(bindPositions[def.name]);
      }
    }
    root.updateMatrixWorld(true);
  }

  syncBonesToBindPose();
  const skeleton = new THREE.Skeleton(boneArray);
  const identityBindMatrix = new THREE.Matrix4();

  // --- 2. Convert Hoodie & Upper-Body Mannequin Meshes into Real SkinnedMeshes ---
  root.updateMatrixWorld(true);
  const invRootMatrix = root.matrixWorld.clone().invert();

  const skinnedEntries = []; // { mesh, zone, isHoodie, isCage, originalMaterial }
  const hoodieSkinnedMeshes = [];

  function isDescendantOf(obj, ancestor) {
    if (!ancestor) return false;
    let cur = obj.parent;
    while (cur) {
      if (cur === ancestor) return true;
      cur = cur.parent;
    }
    return false;
  }

  function convertGroupToSkinned(container, isHoodie) {
    if (!container) return;
    const meshesToConvert = [];
    container.traverse((obj) => {
      if (obj.isMesh && !obj.isSkinnedMesh) {
        const zone = classifyMeshZone(obj.name);
        if (isHoodie || zone !== 'static') {
          meshesToConvert.push({ obj, zone });
        }
      }
    });

    const oldParentsToPrune = new Set();

    for (const { obj, zone } of meshesToConvert) {
      // Determine logical identity-transform target parent so hoodDown/hoodUp toggles stay intact
      let targetParent = container;
      if (isHoodie) {
        if (isDescendantOf(obj, hoodDownGroup)) targetParent = hoodDownGroup;
        else if (isDescendantOf(obj, hoodUpGroup)) targetParent = hoodUpGroup;
        else targetParent = hoodieGroup;
      }

      // Bake local hierarchy transform into cloned geometry -> exact Root Bind Space!
      const relMat = invRootMatrix.clone().multiply(obj.matrixWorld);
      const bakedGeo = obj.geometry.clone();
      bakedGeo.applyMatrix4(relMat);
      applySkinAttributes(THREE, bakedGeo, zone, bindPositions, currentSmoothness);
      bakedGeo.computeBoundingBox();
      bakedGeo.computeBoundingSphere();

      const skinned = new THREE.SkinnedMesh(bakedGeo, obj.material);
      skinned.name = obj.name;
      skinned.castShadow = obj.castShadow;
      skinned.receiveShadow = obj.receiveShadow;
      skinned.frustumCulled = false;
      skinned.userData = { ...obj.userData, rigZone: zone };
      skinned.bind(skeleton, identityBindMatrix);
      if (typeof skinned.computeBoundingBox === 'function') skinned.computeBoundingBox();
      if (typeof skinned.computeBoundingSphere === 'function') skinned.computeBoundingSphere();

      const prevParent = obj.parent;
      if (prevParent) {
        prevParent.remove(obj);
        if (prevParent !== targetParent && prevParent !== hoodieGroup && prevParent !== mannequinGroup) {
          oldParentsToPrune.add(prevParent);
        }
      }
      targetParent.add(skinned);

      // Dispose original un-baked geometry only if no other mesh still references it
      // (safe since we cloned per mesh; original geometry disposal is deferred or harmless)
      const entry = {
        mesh: skinned,
        zone,
        isHoodie,
        isCage: false,
        originalMaterial: obj.material,
      };
      skinnedEntries.push(entry);
      if (isHoodie) {
        hoodieSkinnedMeshes.push(skinned);
      }
    }

    // Remove now-empty intermediate wrapper sub-groups cleanly
    for (const grp of oldParentsToPrune) {
      if (grp.children.length === 0 && grp.parent && grp !== hoodDownGroup && grp !== hoodUpGroup) {
        grp.parent.remove(grp);
      }
    }
    // Second pass for two-level nested empty groups (e.g. GrommetGroup inside DrawstringsGroup)
    for (const child of [...container.children]) {
      if (
        child.isGroup &&
        child.children.length === 0 &&
        child !== hoodDownGroup &&
        child !== hoodUpGroup
      ) {
        container.remove(child);
      }
    }
  }

  convertGroupToSkinned(hoodieGroup, true);
  convertGroupToSkinned(mannequinGroup, false);

  // --- 3. Build Skinned Roblox Layered Clothing Cage Group (InnerCage + OuterCage) ---
  const cageGroup = new THREE.Group();
  cageGroup.name = 'RobloxLayeredClothingCages';
  cageGroup.visible = Boolean(initialShowCage);

  const innerCageMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#38bdf8'),
    wireframe: true,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const outerCageMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#f472b6'),
    wireframe: true,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
  });

  const innerCageGeo = buildLayeredClothingCageGeometry(THREE, -0.055);
  applySkinAttributes(THREE, innerCageGeo, 'cage', bindPositions, currentSmoothness);
  const innerCageMesh = new THREE.SkinnedMesh(innerCageGeo, innerCageMat);
  innerCageMesh.name = 'Hoodie_InnerCage';
  innerCageMesh.frustumCulled = false;
  innerCageMesh.renderOrder = 50;
  innerCageMesh.bind(skeleton, identityBindMatrix);
  cageGroup.add(innerCageMesh);

  const outerCageGeo = buildLayeredClothingCageGeometry(THREE, 0.065);
  applySkinAttributes(THREE, outerCageGeo, 'cage', bindPositions, currentSmoothness);
  const outerCageMesh = new THREE.SkinnedMesh(outerCageGeo, outerCageMat);
  outerCageMesh.name = 'Hoodie_OuterCage';
  outerCageMesh.frustumCulled = false;
  outerCageMesh.renderOrder = 51;
  outerCageMesh.bind(skeleton, identityBindMatrix);
  cageGroup.add(outerCageMesh);

  skinnedEntries.push(
    { mesh: innerCageMesh, zone: 'cage', isHoodie: false, isCage: true, originalMaterial: innerCageMat },
    { mesh: outerCageMesh, zone: 'cage', isHoodie: false, isCage: true, originalMaterial: outerCageMat }
  );
  root.add(cageGroup);

  // --- 4. Build Visual SkeletonHelper + Interactive Joint Markers ---
  const skeletonHelper = new THREE.SkeletonHelper(rootBone);
  skeletonHelper.name = 'R15_SkeletonHelper';
  if (skeletonHelper.material) {
    skeletonHelper.material.depthTest = false;
    skeletonHelper.material.transparent = true;
    skeletonHelper.material.opacity = 0.92;
  }
  // Style bone line segments with sleek studio cyan -> electric-indigo gradient
  if (skeletonHelper.geometry && skeletonHelper.geometry.attributes.color) {
    const cAttr = skeletonHelper.geometry.attributes.color;
    const cStart = new THREE.Color('#38bdf8');
    const cEnd = new THREE.Color('#818cf8');
    for (let i = 0; i < cAttr.count; i += 2) {
      cAttr.setXYZ(i, cStart.r, cStart.g, cStart.b);
      if (i + 1 < cAttr.count) {
        cAttr.setXYZ(i + 1, cEnd.r, cEnd.g, cEnd.b);
      }
    }
    cAttr.needsUpdate = true;
  }
  skeletonHelper.renderOrder = 998;
  skeletonHelper.visible = Boolean(initialShowBones);
  root.add(skeletonHelper);

  const jointMarkersGroup = new THREE.Group();
  jointMarkersGroup.name = 'R15_JointMarkers';
  jointMarkersGroup.visible = Boolean(initialShowBones);

  const jointGeo = new THREE.SphereGeometry(0.032, 18, 14);
  const jointRingGeo = new THREE.SphereGeometry(0.044, 14, 10);
  const jointMarkers = {};
  const jointMaterials = [];

  for (const def of R15_BONE_DEFINITIONS) {
    const coreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(def.color),
      depthTest: false,
      transparent: true,
      opacity: 0.95,
    });
    const haloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ffffff'),
      depthTest: false,
      transparent: true,
      opacity: 0.25,
      wireframe: true,
    });
    jointMaterials.push(coreMat, haloMat);

    const sphere = new THREE.Mesh(jointGeo, coreMat);
    sphere.name = `JointMarker_${def.name}`;
    sphere.renderOrder = 999;
    sphere.userData = { boneName: def.name, isJointMarker: true };

    const halo = new THREE.Mesh(jointRingGeo, haloMat);
    halo.renderOrder = 999;
    halo.userData = { boneName: def.name, isJointMarker: true };
    sphere.add(halo);

    jointMarkers[def.name] = sphere;
    jointMarkersGroup.add(sphere);
  }
  root.add(jointMarkersGroup);

  const _tmpWorldPos = new THREE.Vector3();
  const _tmpInvRoot = new THREE.Matrix4();

  function syncJointMarkers() {
    root.updateMatrixWorld(true);
    _tmpInvRoot.copy(root.matrixWorld).invert();
    for (const def of R15_BONE_DEFINITIONS) {
      const b = bones[def.name];
      const marker = jointMarkers[def.name];
      b.getWorldPosition(_tmpWorldPos);
      _tmpWorldPos.applyMatrix4(_tmpInvRoot);
      marker.position.copy(_tmpWorldPos);

      const isSel = def.name === selectedBoneName;
      const targetScale = isSel ? 1.42 : 1.0;
      marker.scale.setScalar(targetScale);
      if (marker.children[0] && marker.children[0].material) {
        marker.children[0].material.opacity = isSel ? 0.85 : 0.24;
      }
    }
  }

  // --- 5. Weight Heatmap Material & Wireframe Synchronization ---
  const heatmapMaterial = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.56,
    metalness: 0.05,
    wireframe: Boolean(hoodieAsset.materials?.body?.wireframe),
  });

  let unsubWireframe = null;
  if (typeof hoodieAsset.onWireframeChange === 'function') {
    unsubWireframe = hoodieAsset.onWireframeChange((wf) => {
      heatmapMaterial.wireframe = Boolean(wf);
      heatmapMaterial.needsUpdate = true;
    });
  }

  function refreshHeatmap() {
    for (const entry of skinnedEntries) {
      if (!entry.isHoodie) continue;
      if (heatmapEnabled) {
        updateHeatmapVertexColors(THREE, entry.mesh.geometry, heatmapBoneName, boneRgbLookup);
        entry.mesh.material = Array.isArray(entry.originalMaterial)
          ? entry.originalMaterial.map(() => heatmapMaterial)
          : heatmapMaterial;
      } else {
        entry.mesh.material = entry.originalMaterial;
      }
    }
  }

  // --- 6. Apply Active Pose + Manual Rotations ---
  function applyCurrentPose(elapsed = lastElapsed) {
    lastElapsed = elapsed;
    syncBonesToBindPose();

    if (!rigEnabled) {
      skeleton.update();
      syncJointMarkers();
      return;
    }

    const { rots, rootPosOffset } = evaluatePresetPose(activePose, elapsed);
    if (rootPosOffset.x || rootPosOffset.y || rootPosOffset.z) {
      rootBone.position.x += rootPosOffset.x;
      rootBone.position.y += rootPosOffset.y;
      rootBone.position.z += rootPosOffset.z;
    }

    for (const def of R15_BONE_DEFINITIONS) {
      const b = bones[def.name];
      const pRot = rots[def.name] || { x: 0, y: 0, z: 0 };
      const mRot = manualRotations[def.name] || { x: 0, y: 0, z: 0 };
      b.rotation.set(pRot.x + mRot.x, pRot.y + mRot.y, pRot.z + mRot.z);
    }

    root.updateMatrixWorld(true);
    skeleton.update();
    // Invalidate SkinnedMesh posed bounds lazily so Three.js SkinnedMesh.raycast()
    // always hits posed triangles accurately during 3D sticker click/drag!
    for (let i = 0; i < hoodieSkinnedMeshes.length; i++) {
      const sm = hoodieSkinnedMeshes[i];
      sm.boundingBox = null;
      sm.boundingSphere = null;
    }
    syncJointMarkers();
  }

  // Finalize initial bind matrices
  syncBonesToBindPose();
  skeleton.calculateInverses();
  skeleton.update();
  syncJointMarkers();

  // --- 7. Public Control Methods ---

  function setWeightHeatmap(enabled, boneName = heatmapBoneName) {
    heatmapEnabled = Boolean(enabled);
    if (boneName !== undefined) {
      heatmapBoneName = boneName || 'all';
    }
    refreshHeatmap();
  }

  function setBonePosition(boneName, pos) {
    if (!bones[boneName] || !pos) return;
    const def = R15_BONE_DEFINITIONS[BONE_INDEX[boneName]];

    // Reset active pose to bind while editing bind joint positions
    activePose = 'bind';
    for (const d of R15_BONE_DEFINITIONS) {
      manualRotations[d.name] = { x: 0, y: 0, z: 0 };
    }

    const nx = Number.isFinite(pos.x) ? pos.x : bindPositions[boneName].x;
    const ny = Number.isFinite(pos.y) ? pos.y : bindPositions[boneName].y;
    const nz = Number.isFinite(pos.z) ? pos.z : bindPositions[boneName].z;
    bindPositions[boneName].set(nx, ny, nz);

    if (mirrorEnabled && def.mirror && bindPositions[def.mirror]) {
      bindPositions[def.mirror].set(-nx, ny, nz);
    }

    syncBonesToBindPose();
    // Recompute inverse bind matrices immediately so dragging joints never tears mesh in bind pose
    skeleton.calculateInverses();
    skeleton.update();
    syncJointMarkers();
  }

  function getBonePositions() {
    const out = {};
    for (const def of R15_BONE_DEFINITIONS) {
      const v = bindPositions[def.name];
      out[def.name] = { x: v.x, y: v.y, z: v.z };
    }
    return out;
  }

  function rebindWeights(smoothness = currentSmoothness) {
    if (smoothness !== undefined && Number.isFinite(Number(smoothness))) {
      currentSmoothness = clamp(Number(smoothness), 0.1, 1.0);
    }
    syncBonesToBindPose();
    skeleton.calculateInverses();

    for (const entry of skinnedEntries) {
      applySkinAttributes(THREE, entry.mesh.geometry, entry.zone, bindPositions, currentSmoothness);
    }

    if (heatmapEnabled) {
      refreshHeatmap();
    }
    applyCurrentPose(lastElapsed);
  }

  function resetBonesToAuto() {
    for (const def of R15_BONE_DEFINITIONS) {
      bindPositions[def.name].set(...def.defaultPosition);
      manualRotations[def.name] = { x: 0, y: 0, z: 0 };
    }
    activePose = 'bind';
    rebindWeights(currentSmoothness);
  }

  function setBoneMirror(enabled) {
    mirrorEnabled = Boolean(enabled);
  }

  function setSelectedBone(boneName) {
    selectedBoneName = boneName && bones[boneName] ? boneName : null;
    syncJointMarkers();
  }

  function setPose(poseId) {
    const valid = POSE_PRESETS.some((p) => p.id === poseId);
    activePose = valid ? poseId : 'bind';
    // Reset manual pose offsets when switching to a named pose preset
    for (const def of R15_BONE_DEFINITIONS) {
      manualRotations[def.name] = { x: 0, y: 0, z: 0 };
    }
    applyCurrentPose(lastElapsed);
  }

  function setManualBoneRotation(boneName, rot) {
    if (!bones[boneName] || !rot) return;
    manualRotations[boneName] = {
      x: Number.isFinite(rot.x) ? rot.x : 0,
      y: Number.isFinite(rot.y) ? rot.y : 0,
      z: Number.isFinite(rot.z) ? rot.z : 0,
    };
    applyCurrentPose(lastElapsed);
  }

  function resetManualRotations() {
    for (const def of R15_BONE_DEFINITIONS) {
      manualRotations[def.name] = { x: 0, y: 0, z: 0 };
    }
    applyCurrentPose(lastElapsed);
  }

  function updateAnimation(elapsedSeconds) {
    const t = Number.isFinite(elapsedSeconds) ? elapsedSeconds : lastElapsed;
    lastElapsed = t;
    if (!rigEnabled) return;
    const preset = POSE_PRESETS.find((p) => p.id === activePose);
    if (preset && preset.animated) {
      applyCurrentPose(t);
    }
  }

  function setRigEnabled(enabled) {
    rigEnabled = Boolean(enabled);
    if (!rigEnabled) {
      syncBonesToBindPose();
      skeleton.update();
      syncJointMarkers();
    } else {
      applyCurrentPose(lastElapsed);
    }
  }

  function setShowBones(visible) {
    const v = Boolean(visible);
    skeletonHelper.visible = v;
    jointMarkersGroup.visible = v;
    if (v) syncJointMarkers();
  }

  function setShowCage(visible) {
    cageGroup.visible = Boolean(visible);
  }

  function getBoneByName(boneName) {
    return bones[boneName] || null;
  }

  function getJointMarker(boneName) {
    return jointMarkers[boneName] || null;
  }

  function isVisibleInTree(node, stopAt) {
    let cur = node;
    while (cur && cur !== stopAt) {
      if (!cur.visible) return false;
      cur = cur.parent;
    }
    return true;
  }

  /**
   * Merges all currently visible hoodie meshes into ONE single Mesh or SkinnedMesh
   * (`Roblox_Hoodie_UGC`) with deduplicated material slots, exact UVs, normals,
   * and (when includeRig is true) preserved R15 skinIndex / skinWeight attributes.
   * Deliberately omits any temporary heatmap vertex `color` attribute (`COLOR_0`).
   */
  function buildMergedHoodieMesh(includeRig) {
    const visibleMeshes = [];
    hoodieGroup.traverse((obj) => {
      if (obj.isMesh && isVisibleInTree(obj, hoodieGroup)) {
        visibleMeshes.push(obj);
      }
    });

    const mergedMaterials = [];
    const matToSlot = new Map();
    const slotBuckets = [];

    function getMatSlot(mat) {
      if (matToSlot.has(mat)) return matToSlot.get(mat);
      const slot = mergedMaterials.length;
      mergedMaterials.push(mat);
      matToSlot.set(mat, slot);
      slotBuckets.push([]);
      return slot;
    }

    // Count total vertices upfront for compact single-allocation typed arrays
    let totalVerts = 0;
    for (let m = 0; m < visibleMeshes.length; m++) {
      const posAttr = visibleMeshes[m].geometry && visibleMeshes[m].geometry.attributes.position;
      if (posAttr) totalVerts += posAttr.count;
    }

    const positions = new Float32Array(totalVerts * 3);
    const normals = new Float32Array(totalVerts * 3);
    const uvs = new Float32Array(totalVerts * 2);
    const skinIndices = includeRig ? new Uint16Array(totalVerts * 4) : null;
    const skinWeights = includeRig ? new Float32Array(totalVerts * 4) : null;

    let vertOffset = 0;

    for (let m = 0; m < visibleMeshes.length; m++) {
      const mesh = visibleMeshes[m];
      const geo = mesh.geometry;
      const posAttr = geo && geo.attributes.position;
      if (!posAttr || posAttr.count === 0) continue;

      const vCount = posAttr.count;
      const nrmAttr = geo.attributes.normal;
      const uvAttr = geo.attributes.uv;
      const siAttr = includeRig ? geo.attributes.skinIndex : null;
      const swAttr = includeRig ? geo.attributes.skinWeight : null;

      for (let i = 0; i < vCount; i++) {
        const dst3 = (vertOffset + i) * 3;
        positions[dst3] = posAttr.getX(i);
        positions[dst3 + 1] = posAttr.getY(i);
        positions[dst3 + 2] = posAttr.getZ(i);

        if (nrmAttr) {
          normals[dst3] = nrmAttr.getX(i);
          normals[dst3 + 1] = nrmAttr.getY(i);
          normals[dst3 + 2] = nrmAttr.getZ(i);
        } else {
          normals[dst3] = 0;
          normals[dst3 + 1] = 1;
          normals[dst3 + 2] = 0;
        }

        const dst2 = (vertOffset + i) * 2;
        if (uvAttr) {
          uvs[dst2] = uvAttr.getX(i);
          uvs[dst2 + 1] = uvAttr.getY(i);
        } else {
          uvs[dst2] = 0;
          uvs[dst2 + 1] = 0;
        }

        if (includeRig) {
          const dst4 = (vertOffset + i) * 4;
          if (siAttr && swAttr) {
            const src4 = i * 4;
            skinIndices[dst4] = siAttr.array[src4];
            skinIndices[dst4 + 1] = siAttr.array[src4 + 1];
            skinIndices[dst4 + 2] = siAttr.array[src4 + 2];
            skinIndices[dst4 + 3] = siAttr.array[src4 + 3];
            skinWeights[dst4] = swAttr.array[src4];
            skinWeights[dst4 + 1] = swAttr.array[src4 + 1];
            skinWeights[dst4 + 2] = swAttr.array[src4 + 2];
            skinWeights[dst4 + 3] = swAttr.array[src4 + 3];
          } else {
            skinIndices[dst4] = BONE_INDEX.UpperTorso;
            skinWeights[dst4] = 1.0;
          }
        }
      }

      // Collect triangle indices into deduplicated per-material buckets
      const indexAttr = geo.index;
      const rawIdxArr = indexAttr ? indexAttr.array : null;
      const totalIdxCount = rawIdxArr ? rawIdxArr.length : vCount;
      const groups =
        Array.isArray(geo.groups) && geo.groups.length > 0
          ? geo.groups
          : [{ start: 0, count: totalIdxCount, materialIndex: 0 }];

      for (let g = 0; g < groups.length; g++) {
        const grp = groups[g];
        const mat = Array.isArray(mesh.material)
          ? mesh.material[grp.materialIndex] || mesh.material[0]
          : mesh.material;
        const slot = getMatSlot(mat);
        const bucket = slotBuckets[slot];
        const end = Math.min(totalIdxCount, grp.start + grp.count);
        for (let k = grp.start; k < end; k++) {
          const localVert = rawIdxArr ? rawIdxArr[k] : k;
          bucket.push(localVert + vertOffset);
        }
      }

      vertOffset += vCount;
    }

    // Flatten per-material buckets into one contiguous index buffer with clean material groups
    let totalIndexCount = 0;
    for (let s = 0; s < slotBuckets.length; s++) totalIndexCount += slotBuckets[s].length;

    const mergedIndexArray =
      totalVerts <= 65535
        ? new Uint16Array(totalIndexCount)
        : new Uint32Array(totalIndexCount);

    const mergedGeo = new THREE.BufferGeometry();
    mergedGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    mergedGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    mergedGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    if (includeRig) {
      mergedGeo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
      mergedGeo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
    }

    let cursor = 0;
    for (let s = 0; s < slotBuckets.length; s++) {
      const bucket = slotBuckets[s];
      if (bucket.length === 0) continue;
      mergedIndexArray.set(bucket, cursor);
      mergedGeo.addGroup(cursor, bucket.length, s);
      cursor += bucket.length;
    }

    mergedGeo.setIndex(new THREE.BufferAttribute(mergedIndexArray, 1));
    mergedGeo.computeBoundingBox();
    mergedGeo.computeBoundingSphere();

    const finalMat = mergedMaterials.length === 1 ? mergedMaterials[0] : mergedMaterials;
    let mergedMesh;
    if (includeRig) {
      mergedMesh = new THREE.SkinnedMesh(mergedGeo, finalMat);
      mergedMesh.frustumCulled = false;
      mergedMesh.bind(skeleton, identityBindMatrix);
    } else {
      mergedMesh = new THREE.Mesh(mergedGeo, finalMat);
    }
    mergedMesh.name = 'Roblox_Hoodie_UGC';
    mergedMesh.castShadow = true;
    mergedMesh.receiveShadow = true;

    return { mesh: mergedMesh, geometry: mergedGeo };
  }

  /**
   * Prepares a clean Bind-Pose hierarchy for GLTFExporter / OBJExporter.
   *   - includeRig: true  -> exports real SkinnedMeshes + live R15 Bone hierarchy (glTF `skins`!)
   *   - includeRig: false -> exports plain static Mesh clones (no `skins`)
   *   - mergeSingleMesh: true -> merges all visible hoodie meshes into ONE `Roblox_Hoodie_UGC` mesh!
   *   - includeCage: true -> includes Hoodie_InnerCage & Hoodie_OuterCage
   *   - includeMannequin: true -> includes stylized R15 mannequin
   * Always restores real PBR materials (never heatmap), strips leftover COLOR_0,
   * excludes debug gizmos, includes only the active visible hood state, and restores live pose in cleanup().
   */
  function prepareForExport(exportOpts = {}) {
    const {
      includeRig = true,
      includeCage = false,
      includeMannequin = false,
      mergeSingleMesh = false,
    } = exportOpts || {};

    const exportSkinned = Boolean(includeRig) && rigEnabled;

    // Save current live state
    const savedHeatmap = heatmapEnabled;
    const savedShowBones = skeletonHelper.visible;
    const savedShowCage = cageGroup.visible;
    const savedShowMannequin = mannequinGroup.visible;
    const savedHoodieVisible = hoodieGroup.visible;
    const savedPose = activePose;
    const savedManual = {};
    for (const def of R15_BONE_DEFINITIONS) {
      savedManual[def.name] = { ...manualRotations[def.name] };
    }

    // Temporarily disable heatmap so real PBR materials export cleanly
    if (savedHeatmap) {
      heatmapEnabled = false;
      refreshHeatmap();
    }

    // Strip any leftover temporary heatmap vertex color attributes so glTF never writes tinted COLOR_0
    for (let i = 0; i < hoodieSkinnedMeshes.length; i++) {
      const geo = hoodieSkinnedMeshes[i].geometry;
      if (geo && geo.attributes.color) {
        geo.deleteAttribute('color');
      }
    }

    // Snap skeleton cleanly to Bind Pose
    syncBonesToBindPose();
    skeleton.update();

    if (exportSkinned) {
      skeletonHelper.visible = false;
      jointMarkersGroup.visible = false;
      cageGroup.visible = Boolean(includeCage);
      mannequinGroup.visible = Boolean(includeMannequin);

      let mergedResult = null;
      if (mergeSingleMesh) {
        mergedResult = buildMergedHoodieMesh(true);
        hoodieGroup.visible = false;
        root.add(mergedResult.mesh);
      }

      root.updateMatrixWorld(true);
      skeleton.update();

      return {
        object: root,
        cleanup() {
          if (mergedResult) {
            root.remove(mergedResult.mesh);
            mergedResult.geometry.dispose();
          }
          hoodieGroup.visible = savedHoodieVisible;
          skeletonHelper.visible = savedShowBones;
          jointMarkersGroup.visible = savedShowBones;
          cageGroup.visible = savedShowCage;
          mannequinGroup.visible = savedShowMannequin;
          activePose = savedPose;
          for (const def of R15_BONE_DEFINITIONS) {
            manualRotations[def.name] = savedManual[def.name];
          }
          heatmapEnabled = savedHeatmap;
          refreshHeatmap();
          applyCurrentPose(lastElapsed);
        },
      };
    }

    // Static (unrigged) export: build a clean Group of plain static Mesh(es) in Bind Pose
    const staticGroup = new THREE.Group();
    staticGroup.name = 'RobloxHoodieStaticExport';
    const tempGeos = [];

    function appendStaticFrom(sourceGroup) {
      if (!sourceGroup) return;
      sourceGroup.updateMatrixWorld(true);
      sourceGroup.traverse((obj) => {
        if (!obj.isMesh) return;
        if (!isVisibleInTree(obj, sourceGroup)) return;
        const geo = obj.geometry.clone();
        if (geo.attributes.skinIndex) geo.deleteAttribute('skinIndex');
        if (geo.attributes.skinWeight) geo.deleteAttribute('skinWeight');
        if (geo.attributes.color) geo.deleteAttribute('color');
        const rel = invRootMatrix.clone().multiply(obj.matrixWorld);
        geo.applyMatrix4(rel);
        tempGeos.push(geo);

        const staticMesh = new THREE.Mesh(geo, obj.material);
        staticMesh.name = obj.name;
        staticGroup.add(staticMesh);
      });
    }

    if (mergeSingleMesh) {
      const mergedStatic = buildMergedHoodieMesh(false);
      tempGeos.push(mergedStatic.geometry);
      staticGroup.add(mergedStatic.mesh);
    } else {
      appendStaticFrom(hoodieGroup);
    }
    if (includeCage) appendStaticFrom(cageGroup);
    if (includeMannequin) appendStaticFrom(mannequinGroup);

    return {
      object: staticGroup,
      cleanup() {
        for (const g of tempGeos) g.dispose();
        activePose = savedPose;
        for (const def of R15_BONE_DEFINITIONS) {
          manualRotations[def.name] = savedManual[def.name];
        }
        heatmapEnabled = savedHeatmap;
        refreshHeatmap();
        applyCurrentPose(lastElapsed);
      },
    };
  }

  function dispose() {
    if (unsubWireframe) {
      unsubWireframe();
      unsubWireframe = null;
    }
    heatmapEnabled = false;
    refreshHeatmap();

    if (skeletonHelper.parent) skeletonHelper.parent.remove(skeletonHelper);
    if (skeletonHelper.geometry) skeletonHelper.geometry.dispose();
    if (skeletonHelper.material) skeletonHelper.material.dispose();

    if (jointMarkersGroup.parent) jointMarkersGroup.parent.remove(jointMarkersGroup);
    jointGeo.dispose();
    jointRingGeo.dispose();
    for (const m of jointMaterials) m.dispose();

    if (cageGroup.parent) cageGroup.parent.remove(cageGroup);
    innerCageGeo.dispose();
    outerCageGeo.dispose();
    innerCageMat.dispose();
    outerCageMat.dispose();

    heatmapMaterial.dispose();
    if (rootBone.parent) rootBone.parent.remove(rootBone);
  }

  return {
    skeleton,
    rootBone,
    bones,
    skeletonHelper,
    jointMarkersGroup,
    cageGroup,
    skinnedMeshes: hoodieSkinnedMeshes,
    setWeightHeatmap,
    setBonePosition,
    getBonePositions,
    rebindWeights,
    resetBonesToAuto,
    setBoneMirror,
    setSelectedBone,
    setPose,
    setManualBoneRotation,
    resetManualRotations,
    updateAnimation,
    setRigEnabled,
    setShowBones,
    setShowCage,
    prepareForExport,
    getBoneByName,
    getJointMarker,
    dispose,
  };
}
