import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { OBJExporter } from 'three/addons/exporters/OBJExporter.js';
import {
  createRobloxHoodie,
  resolveStickerZoneFromHit,
  GARMENT_TYPES,
} from './hoodie-geometry.js';
import { createFabricTextures } from './texture-engine.js';
import {
  createHoodieRig,
  R15_BONE_DEFINITIONS,
  POSE_PRESETS,
} from './rigging-engine.js';

export { GARMENT_TYPES, R15_BONE_DEFINITIONS, POSE_PRESETS };

/**
 * Curated fashion-studio camera presets tuned for the R15 hoodie proportions
 * (avatar feet at y = 0, torso centered around y = 1.25, hood-up crown y = 2.313).
 */
export const CAMERA_PRESETS = {
  hero: {
    position: [2.25, 1.46, 4.38],
    target: [0.0, 1.18, 0.0],
  },
  front: {
    position: [0.0, 1.32, 4.85],
    target: [0.0, 1.18, 0.0],
  },
  back: {
    position: [0.0, 1.34, -4.85],
    target: [0.0, 1.18, 0.0],
  },
  side: {
    position: [4.85, 1.32, 0.20],
    target: [0.0, 1.18, 0.0],
  },
  leftSleeve: {
    position: [4.55, 1.32, 0.78],
    target: [0.30, 1.22, 0.0],
  },
  rightSleeve: {
    position: [-4.55, 1.32, 0.78],
    target: [-0.30, 1.22, 0.0],
  },
  hood: {
    position: [1.18, 2.02, 2.26],
    target: [0.0, 1.84, -0.02],
  },
};

const BACKDROP_CONFIGS = {
  obsidian: {
    bgTop: '#07080d',
    bgMid: '#121521',
    bgBottom: '#06070b',
    fogColor: '#090b11',
    fogDensity: 0.042,
    exposure: 1.08,
    envIntensity: 0.56,
    hemiSky: '#c7d6ff',
    hemiGround: '#161924',
    hemiIntensity: 0.42,
    keyColor: '#fff6ec',
    keyIntensity: 2.35,
    fillColor: '#7ea2ff',
    fillIntensity: 0.82,
    rimColor: '#8b8efb',
    rimIntensity: 1.65,
    accentRimColor: '#38bdf8',
    accentRimIntensity: 0.55,
    pedestalColor: '#131621',
    pedestalRoughness: 0.72,
    pedestalMetalness: 0.25,
    ringColor: '#6366f1',
    ringOpacity: 0.72,
    guideRingColor: '#ffffff',
    guideRingOpacity: 0.10,
    shadowOpacity: 0.34,
  },
  daylight: {
    bgTop: '#d7dfec',
    bgMid: '#f2f5fa',
    bgBottom: '#cfd8e6',
    fogColor: '#e4e9f2',
    fogDensity: 0.032,
    exposure: 0.96,
    envIntensity: 0.62,
    hemiSky: '#ffffff',
    hemiGround: '#c8d1e0',
    hemiIntensity: 0.78,
    keyColor: '#ffffff',
    keyIntensity: 2.05,
    fillColor: '#dbeafe',
    fillIntensity: 0.95,
    rimColor: '#f8fafc',
    rimIntensity: 1.05,
    accentRimColor: '#e2e8f0',
    accentRimIntensity: 0.35,
    pedestalColor: '#e2e7f0',
    pedestalRoughness: 0.84,
    pedestalMetalness: 0.06,
    ringColor: '#64748b',
    ringOpacity: 0.45,
    guideRingColor: '#1e293b',
    guideRingOpacity: 0.14,
    shadowOpacity: 0.18,
  },
  neon: {
    bgTop: '#070512',
    bgMid: '#1a1033',
    bgBottom: '#06040d',
    fogColor: '#0c081a',
    fogDensity: 0.045,
    exposure: 1.12,
    envIntensity: 0.46,
    hemiSky: '#a78bfa',
    hemiGround: '#120b24',
    hemiIntensity: 0.46,
    keyColor: '#eef2ff',
    keyIntensity: 2.1,
    fillColor: '#22d3ee',
    fillIntensity: 1.25,
    rimColor: '#f43f5e',
    rimIntensity: 2.15,
    accentRimColor: '#a855f7',
    accentRimIntensity: 1.25,
    pedestalColor: '#110d1f',
    pedestalRoughness: 0.56,
    pedestalMetalness: 0.38,
    ringColor: '#22d3ee',
    ringOpacity: 0.88,
    guideRingColor: '#c084fc',
    guideRingOpacity: 0.22,
    shadowOpacity: 0.42,
  },
};

function createCycloramaTexture(cfg) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, cfg.bgTop);
  grad.addColorStop(0.42, cfg.bgMid);
  grad.addColorStop(0.68, cfg.bgMid);
  grad.addColorStop(1.0, cfg.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const bloom = ctx.createRadialGradient(256, 235, 16, 256, 235, 240);
  bloom.addColorStop(0, 'rgba(255, 255, 255, 0.07)');
  bloom.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.needsUpdate = true;
  return texture;
}

function isObjectVisibleWithin(obj, stopAt) {
  let cursor = obj;
  while (cursor) {
    if (!cursor.visible) return false;
    if (cursor === stopAt) break;
    cursor = cursor.parent;
  }
  return true;
}

function countGroupStats(group, visibleOnly = true) {
  let triangles = 0;
  let meshes = 0;
  if (!group) return { triangles, meshes };

  group.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry) return;
    if (visibleOnly && !isObjectVisibleWithin(obj, group)) return;
    meshes += 1;
    const geom = obj.geometry;
    if (geom.index) {
      triangles += Math.floor(geom.index.count / 3);
    } else if (geom.attributes && geom.attributes.position) {
      triangles += Math.floor(geom.attributes.position.count / 3);
    }
  });

  return { triangles, meshes };
}

function cloneVisibleHierarchy(node) {
  if (!node || !node.visible) return null;
  const clone = node.isMesh
    ? new THREE.Mesh(node.geometry, node.material)
    : new THREE.Group();
  clone.name = node.name;
  clone.position.copy(node.position);
  clone.quaternion.copy(node.quaternion);
  clone.scale.copy(node.scale);
  for (const child of node.children) {
    const clonedChild = cloneVisibleHierarchy(child);
    if (clonedChild) clone.add(clonedChild);
  }
  return clone;
}

function getMirrorBoneName(boneName) {
  if (typeof boneName !== 'string') return null;
  if (boneName.startsWith('Left')) return `Right${boneName.slice(4)}`;
  if (boneName.startsWith('Right')) return `Left${boneName.slice(5)}`;
  return null;
}

function triggerDownloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export class StudioViewer {
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.envRenderTarget = null;
    this.backdropTexture = null;
    this.backdropDome = null;

    this.lights = {};
    this.stage = {};

    this.hoodie = null;
    this.rig = null;
    this.textures = null;

    this.transformControls = null;
    this.transformHelper = null;
    this.boneGizmoProxy = null;
    this.raycaster = new THREE.Raycaster();
    this.pointerNDC = new THREE.Vector2();
    this._pointerDownPos = null;
    this._isDraggingGizmo = false;
    this.stickerDragMode = false;
    this._isDraggingSticker = false;
    this._stickerDragPointerId = null;
    this._lastStickerHit = null;
    this._pendingStickerHit = null;
    this._stickerMoveRaf = null;
    this.callbacks = {};

    this.backdropMode = 'obsidian';
    this.detailLevel = 'ugc';
    this.garmentType = 'hoodie';
    this.hasHood = true;
    this.wireframe = false;
    this.mannequinVisible = true;
    this.hoodUp = false;

    this.rigMode = 'auto';
    this.selectedBone = 'LeftUpperArm';
    this.rigSmoothness = 0.55;
    this.boneMirror = true;
    this.showBones = false;
    this.showCage = false;
    this.weightHeatmap = false;
    this.activePoseId = 'bind';
    this.manualBoneRotations = {};
    this._lastDesignOptions = null;

    this.cameraAnim = null;
    this.rafId = null;
    this._startTime = performance.now();
    this.resizeObserver = null;
    this.disposed = false;
  }

  init(initialState = {}, callbacks = {}) {
    this.callbacks = callbacks || {};

    const width = Math.max(this.container.clientWidth || window.innerWidth, 1);
    const height = Math.max(this.container.clientHeight || window.innerHeight, 1);

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 65);
    const hero = CAMERA_PRESETS.hero;
    this.camera.position.set(...hero.position);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = BACKDROP_CONFIGS.obsidian.exposure;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);

    // PMREM Studio Reflection Environment
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = pmrem.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // OrbitControls with damped inertia and safe studio bounds
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.068;
    this.controls.rotateSpeed = 0.85;
    this.controls.zoomSpeed = 0.9;
    this.controls.panSpeed = 0.55;
    this.controls.minDistance = 1.25;
    this.controls.maxDistance = 7.6;
    this.controls.minPolarAngle = 0.22;
    this.controls.maxPolarAngle = Math.PI * 0.508;
    this.controls.target.set(...hero.target);
    this.controls.autoRotate = Boolean(initialState.autoRotate);
    this.controls.autoRotateSpeed = 1.15;

    this.controls.addEventListener('start', () => {
      this.cameraAnim = null;
    });

    this._buildLighting();
    this._buildStudioStage();
    this.setBackdrop(initialState.backdrop || 'obsidian');

    // Construct PBR Fabric Textures + Procedural 3D Roblox Garment
    this.detailLevel = initialState.detailLevel === 'hd' ? 'hd' : 'ugc';
    this.garmentType = initialState.garmentType || 'hoodie';
    this.hoodUp = Boolean(initialState.hoodUp);
    this.mannequinVisible = initialState.showMannequin !== false;
    this.wireframe = Boolean(initialState.wireframe);
    this.rigMode = initialState.rigMode || 'auto';
    this.selectedBone = initialState.selectedBone || 'LeftUpperArm';
    this.rigSmoothness = typeof initialState.rigSmoothness === 'number' ? initialState.rigSmoothness : 0.55;
    this.boneMirror = initialState.boneMirror !== false;
    this.showBones = Boolean(initialState.showBones);
    this.showCage = Boolean(initialState.showCage);
    this.weightHeatmap = Boolean(initialState.weightHeatmap);
    this.activePoseId = initialState.poseId || 'bind';
    this._lastDesignOptions = { ...initialState };

    this.textures = createFabricTextures(THREE, initialState);
    this.hoodie = createRobloxHoodie(THREE, this.textures, {
      ...initialState,
      detailLevel: this.detailLevel,
      garmentType: this.garmentType,
      hoodUp: this.hoodUp,
      showMannequin: this.mannequinVisible,
      wireframe: this.wireframe,
    });
    this.hasHood = this.hoodie ? this.hoodie.hasHood !== false : true;
    if (!this.hasHood) {
      this.hoodUp = false;
    }

    if (this.hoodie && this.hoodie.root) {
      this.scene.add(this.hoodie.root);
    }

    // Initialize R15 Auto-Rigging & Skinning Engine
    this._initRigSystem(initialState);
    this._initTransformGizmo();
    this._bindCanvasPicking();

    // Responsive ResizeObserver
    this.resizeObserver = new ResizeObserver(() => this._handleResize());
    this.resizeObserver.observe(this.container);
    window.addEventListener('resize', this._boundWindowResize = () => this._handleResize());

    this._handleResize();
    this._startLoop();

    return this.getMeshStats();
  }

  _initRigSystem(initialState = {}) {
    if (!this.hoodie || typeof createHoodieRig !== 'function') return;

    this.rig = createHoodieRig(THREE, this.hoodie, {
      smoothness: this.rigSmoothness,
      showBones: this.showBones,
      showCage: this.showCage,
      mirror: this.boneMirror,
    });

    if (!this.rig) return;

    if (this.rig.skeletonHelper && !this.rig.skeletonHelper.parent) {
      this.scene.add(this.rig.skeletonHelper);
    }
    if (this.rig.jointMarkersGroup && !this.rig.jointMarkersGroup.parent && this.hoodie.root) {
      this.hoodie.root.add(this.rig.jointMarkersGroup);
    }
    if (this.rig.cageGroup && !this.rig.cageGroup.parent && this.hoodie.root) {
      this.hoodie.root.add(this.rig.cageGroup);
    }

    if (typeof this.rig.setRigEnabled === 'function') {
      this.rig.setRigEnabled(this.rigMode !== 'static');
    }
    if (typeof this.rig.setBoneMirror === 'function') {
      this.rig.setBoneMirror(this.boneMirror);
    }
    if (typeof this.rig.setShowBones === 'function') {
      this.rig.setShowBones(this.showBones);
    }
    if (typeof this.rig.setShowCage === 'function') {
      this.rig.setShowCage(this.showCage);
    }
    if (initialState.poseId && typeof this.rig.setPose === 'function') {
      this.rig.setPose(initialState.poseId);
    }

    this._highlightSelectedJointMarker();
  }

  _initTransformGizmo() {
    if (!this.hoodie || !this.hoodie.root) return;

    this.boneGizmoProxy = new THREE.Object3D();
    this.boneGizmoProxy.name = '__BoneGizmoProxy';
    this.scene.add(this.boneGizmoProxy);

    this.transformControls = new TransformControls(this.camera, this.renderer.domElement);
    this.transformControls.setMode('translate');
    this.transformControls.setSize(0.68);
    this.transformControls.setSpace('local');

    // Three.js r170+ requires adding transformControls.getHelper() to the scene
    this.transformHelper = typeof this.transformControls.getHelper === 'function'
      ? this.transformControls.getHelper()
      : this.transformControls;
    this.transformHelper.visible = false;
    this.transformControls.enabled = false;
    this.scene.add(this.transformHelper);

    this.transformControls.addEventListener('dragging-changed', (event) => {
      this._isDraggingGizmo = Boolean(event.value);
      if (this.controls) {
        this.controls.enabled = !this._isDraggingGizmo;
      }

      if (!this._isDraggingGizmo && this.rig && this.rigMode === 'manual' && this.selectedBone) {
        if (typeof this.rig.rebindWeights === 'function') {
          this.rig.rebindWeights(this.rigSmoothness);
        }
        if (this.weightHeatmap && typeof this.rig.setWeightHeatmap === 'function') {
          this.rig.setWeightHeatmap(true, this.selectedBone);
        }
        const positions = this.getBonePositions();
        this._syncGizmoToSelectedBone();
        this.callbacks.onBoneDragEnd?.(this.selectedBone, positions);
      }
    });

    this.transformControls.addEventListener('objectChange', () => {
      if (!this._isDraggingGizmo || !this.rig || this.rigMode !== 'manual' || !this.selectedBone) {
        return;
      }
      const p = this.boneGizmoProxy.position;
      const clamped = {
        x: Math.max(-0.95, Math.min(0.95, p.x)),
        y: Math.max(0.45, Math.min(2.32, p.y)),
        z: Math.max(-0.50, Math.min(0.50, p.z)),
      };
      p.set(clamped.x, clamped.y, clamped.z);
      this._applyBonePosition(this.selectedBone, clamped);
      const positions = this.getBonePositions();
      this.callbacks.onBonePositionChange?.(this.selectedBone, positions);
    });

    this._syncGizmoToSelectedBone();
  }

  _bindCanvasPicking() {
    const domEl = this.renderer.domElement;

    this._boundPointerDown = (event) => {
      if (event.button !== 0) return;
      this._pointerDownPos = { x: event.clientX, y: event.clientY };
    };

    this._boundPointerUp = (event) => {
      if (event.button !== 0 || !this._pointerDownPos) return;
      const dx = event.clientX - this._pointerDownPos.x;
      const dy = event.clientY - this._pointerDownPos.y;
      this._pointerDownPos = null;

      if (Math.hypot(dx, dy) > 5 || this._isDraggingGizmo) return;
      if (!this.rig || !this.rig.jointMarkersGroup || !this.rig.jointMarkersGroup.visible) return;

      const rect = domEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      this.pointerNDC.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointerNDC, this.camera);
      const hits = this.raycaster.intersectObjects(this.rig.jointMarkersGroup.children, true);
      if (!hits.length) return;

      let cursor = hits[0].object;
      let boneName = null;
      while (cursor && cursor !== this.rig.jointMarkersGroup) {
        if (cursor.userData && cursor.userData.boneName) {
          boneName = cursor.userData.boneName;
          break;
        }
        cursor = cursor.parent;
      }

      if (boneName) {
        this.selectBone(boneName);
        this.callbacks.onBoneSelect?.(boneName);
      }
    };

    domEl.addEventListener('pointerdown', this._boundPointerDown);
    domEl.addEventListener('pointerup', this._boundPointerUp);

    // Direct 3D Click & Drag Sticker Placement (capture phase so hoodie hits pause OrbitControls
    // while dragging on empty background still lets OrbitControls spin the camera naturally!)
    this._boundStickerPointerDown = (event) => {
      if (event.button !== 0 || !this.stickerDragMode || this._isDraggingGizmo) return;
      if (this.transformControls && this.transformControls.enabled && this.transformControls.axis) {
        return;
      }

      const hitInfo = this._raycastHoodieStickerHit(event.clientX, event.clientY);
      if (!hitInfo) return;

      this._isDraggingSticker = true;
      this._stickerDragPointerId = event.pointerId;
      this._lastStickerHit = hitInfo;
      if (this.controls) this.controls.enabled = false;
      this.container.classList.add('is-sticker-dragging');

      event.stopPropagation();
      try {
        domEl.setPointerCapture?.(event.pointerId);
      } catch (_) {
        // Pointer capture may not be supported on synthetic events
      }

      this.callbacks.onStickerPlacement?.({ ...hitInfo, phase: 'start' });
    };

    this._boundStickerPointerMove = (event) => {
      if (!this._isDraggingSticker) return;
      if (this._stickerDragPointerId !== null && event.pointerId !== this._stickerDragPointerId) {
        return;
      }

      const hitInfo = this._raycastHoodieStickerHit(event.clientX, event.clientY);
      if (!hitInfo) return;

      this._lastStickerHit = hitInfo;
      this._pendingStickerHit = hitInfo;

      if (this._stickerMoveRaf === null) {
        this._stickerMoveRaf = window.requestAnimationFrame(() => {
          this._stickerMoveRaf = null;
          if (!this._pendingStickerHit) return;
          const nextHit = this._pendingStickerHit;
          this._pendingStickerHit = null;
          this.callbacks.onStickerPlacement?.({ ...nextHit, phase: 'move' });
        });
      }
    };

    this._boundStickerPointerUp = (event) => {
      if (!this._isDraggingSticker) return;
      if (this._stickerDragPointerId !== null && event.pointerId !== this._stickerDragPointerId) {
        return;
      }

      if (this._stickerMoveRaf !== null) {
        window.cancelAnimationFrame(this._stickerMoveRaf);
        this._stickerMoveRaf = null;
      }

      const finalHit = this._pendingStickerHit || this._lastStickerHit;
      this._pendingStickerHit = null;
      this._isDraggingSticker = false;
      const pid = this._stickerDragPointerId;
      this._stickerDragPointerId = null;

      try {
        if (pid !== null && domEl.hasPointerCapture?.(pid)) {
          domEl.releasePointerCapture(pid);
        }
      } catch (_) {
        // Ignore release errors
      }

      this.container.classList.remove('is-sticker-dragging');
      if (this.controls) {
        this.controls.enabled = !this._isDraggingGizmo;
      }

      if (finalHit) {
        this.callbacks.onStickerPlacement?.({ ...finalHit, phase: 'end' });
      }
    };

    domEl.addEventListener('pointerdown', this._boundStickerPointerDown, { capture: true });
    domEl.addEventListener('pointermove', this._boundStickerPointerMove);
    domEl.addEventListener('pointerup', this._boundStickerPointerUp);
    domEl.addEventListener('pointercancel', this._boundStickerPointerUp);
  }

  _raycastHoodieStickerHit(clientX, clientY) {
    if (!this.hoodie || !this.hoodie.hoodieGroup || !this.renderer || !this.camera) return null;
    if (typeof resolveStickerZoneFromHit !== 'function') return null;

    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.hoodie.hoodieGroup.updateMatrixWorld(true);
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.hoodie.hoodieGroup.children, true);

    for (const hit of hits) {
      if (!isObjectVisibleWithin(hit.object, this.hoodie.hoodieGroup)) continue;
      const resolved = resolveStickerZoneFromHit(hit);
      if (resolved && resolved.zone) {
        return {
          zone: resolved.zone,
          x: Math.max(0, Math.min(1, Number(resolved.x) || 0.5)),
          y: Math.max(0, Math.min(1, Number(resolved.y) || 0.5)),
        };
      }
    }

    return null;
  }

  setStickerDragMode(enabled) {
    this.stickerDragMode = Boolean(enabled);
    if (this.container) {
      this.container.classList.toggle('is-sticker-drag', this.stickerDragMode);
    }
    if (!this.stickerDragMode && this._isDraggingSticker) {
      this._isDraggingSticker = false;
      this._stickerDragPointerId = null;
      this._pendingStickerHit = null;
      if (this._stickerMoveRaf !== null) {
        window.cancelAnimationFrame(this._stickerMoveRaf);
        this._stickerMoveRaf = null;
      }
      if (this.container) {
        this.container.classList.remove('is-sticker-dragging');
      }
      if (this.controls) {
        this.controls.enabled = !this._isDraggingGizmo;
      }
    }
  }

  focusZone(zone) {
    const map = {
      front: 'front',
      back: 'back',
      leftSleeve: 'leftSleeve',
      rightSleeve: 'rightSleeve',
    };
    const preset = map[zone] || 'hero';
    this.setCameraPreset(preset, 520);
  }

  _applyBonePosition(boneName, pos) {
    if (!this.rig || typeof this.rig.setBonePosition !== 'function') return;
    this.rig.setBonePosition(boneName, pos);

    // Fallback L/R mirror only when rigging-engine does not manage mirror internally
    if (this.boneMirror && typeof this.rig.setBoneMirror !== 'function') {
      const mirrorName = getMirrorBoneName(boneName);
      if (mirrorName) {
        this.rig.setBonePosition(mirrorName, { x: -pos.x, y: pos.y, z: pos.z });
      }
    }
  }

  _highlightSelectedJointMarker() {
    if (!this.rig || !this.rig.jointMarkersGroup) return;
    if (typeof this.rig.setSelectedBone === 'function') {
      this.rig.setSelectedBone(this.selectedBone);
      return;
    }
    this.rig.jointMarkersGroup.traverse((obj) => {
      if (!obj.isMesh || !obj.userData || !obj.userData.boneName) return;
      const isSelected = obj.userData.boneName === this.selectedBone;
      const targetScale = isSelected ? 1.38 : 1.0;
      obj.scale.setScalar(targetScale);
    });
  }

  _syncGizmoToSelectedBone() {
    if (!this.transformControls || !this.transformHelper || !this.boneGizmoProxy) return;

    const shouldShow =
      this.rigMode === 'manual' &&
      Boolean(this.selectedBone) &&
      Boolean(this.rig);

    if (!shouldShow) {
      this.transformControls.detach();
      this.transformHelper.visible = false;
      this.transformControls.enabled = false;
      return;
    }

    const positions = this.getBonePositions();
    const pos = positions && positions[this.selectedBone];
    if (!pos) {
      this.transformControls.detach();
      this.transformHelper.visible = false;
      this.transformControls.enabled = false;
      return;
    }

    this.boneGizmoProxy.position.set(pos.x, pos.y, pos.z);
    this.boneGizmoProxy.updateMatrixWorld(true);
    this.transformControls.attach(this.boneGizmoProxy);
    this.transformHelper.visible = true;
    this.transformControls.enabled = true;
  }

  // -------------------------------------------------------------------------
  // Public Rigging & Pose Controls
  // -------------------------------------------------------------------------

  setRigMode(mode = 'auto') {
    this.rigMode = mode;
    if (this.rig && typeof this.rig.setRigEnabled === 'function') {
      this.rig.setRigEnabled(mode !== 'static');
    }
    if (mode === 'manual' && this.rig && typeof this.rig.setPose === 'function') {
      this.rig.setPose('bind');
    }
    if (mode === 'static' && this.rig && typeof this.rig.setPose === 'function') {
      this.rig.setPose('bind');
    }
    this._syncGizmoToSelectedBone();
  }

  selectBone(boneName) {
    if (!boneName) return;
    this.selectedBone = boneName;
    this._highlightSelectedJointMarker();
    if (this.weightHeatmap && this.rig && typeof this.rig.setWeightHeatmap === 'function') {
      this.rig.setWeightHeatmap(true, this.selectedBone);
    }
    this._syncGizmoToSelectedBone();
  }

  setBonePosition(boneName, pos) {
    if (!this.rig || !boneName || !pos) return;
    this._applyBonePosition(boneName, pos);
    if (boneName === this.selectedBone) {
      this._syncGizmoToSelectedBone();
    }
  }

  getBonePositions() {
    if (!this.rig || typeof this.rig.getBonePositions !== 'function') return {};
    return this.rig.getBonePositions() || {};
  }

  setBoneMirror(enabled) {
    this.boneMirror = Boolean(enabled);
    if (this.rig && typeof this.rig.setBoneMirror === 'function') {
      this.rig.setBoneMirror(this.boneMirror);
    }
  }

  rebindWeights(smoothness = this.rigSmoothness) {
    this.rigSmoothness = smoothness;
    if (!this.rig || typeof this.rig.rebindWeights !== 'function') return;
    this.rig.rebindWeights(smoothness);
    if (this.weightHeatmap && typeof this.rig.setWeightHeatmap === 'function') {
      this.rig.setWeightHeatmap(true, this.selectedBone);
    }
  }

  resetBonesToAuto() {
    if (!this.rig || typeof this.rig.resetBonesToAuto !== 'function') return {};
    this.activePoseId = 'bind';
    this.manualBoneRotations = {};
    this.rig.resetBonesToAuto();
    if (this.weightHeatmap && typeof this.rig.setWeightHeatmap === 'function') {
      this.rig.setWeightHeatmap(true, this.selectedBone);
    }
    this._syncGizmoToSelectedBone();
    return this.getBonePositions();
  }

  setShowBones(visible) {
    this.showBones = Boolean(visible);
    if (this.rig && typeof this.rig.setShowBones === 'function') {
      this.rig.setShowBones(this.showBones);
    }
  }

  setShowCage(visible) {
    this.showCage = Boolean(visible);
    if (this.rig && typeof this.rig.setShowCage === 'function') {
      this.rig.setShowCage(this.showCage);
    }
  }

  setWeightHeatmap(enabled, boneName = this.selectedBone) {
    this.weightHeatmap = Boolean(enabled);
    if (this.rig && typeof this.rig.setWeightHeatmap === 'function') {
      this.rig.setWeightHeatmap(this.weightHeatmap, boneName || this.selectedBone || 'all');
    }
  }

  setPose(poseId = 'bind') {
    this.activePoseId = poseId || 'bind';
    this.manualBoneRotations = {};
    if (!this.rig || typeof this.rig.setPose !== 'function') return;
    this.rig.setPose(this.activePoseId);
    if (this.activePoseId !== 'bind' && this.rigMode === 'manual') {
      this._syncGizmoToSelectedBone();
    }
  }

  setManualBoneRotation(boneName, eulerObj) {
    if (boneName && eulerObj) {
      this.manualBoneRotations[boneName] = { ...eulerObj };
    }
    if (!this.rig || typeof this.rig.setManualBoneRotation !== 'function') return;
    this.rig.setManualBoneRotation(boneName, eulerObj);
  }

  setDetailLevel(level = 'ugc', designOptions = null) {
    const nextLevel = level === 'hd' ? 'hd' : 'ugc';
    if (designOptions) {
      this._lastDesignOptions = { ...designOptions };
    }
    if (nextLevel === this.detailLevel && this.hoodie) {
      return this.getMeshStats();
    }
    return this._rebuildGarment({
      detailLevel: nextLevel,
      garmentType: this.garmentType,
      designOptions,
    });
  }

  setGarmentType(garmentType = 'hoodie', designOptions = null) {
    const nextType = garmentType || 'hoodie';
    if (designOptions) {
      this._lastDesignOptions = { ...designOptions };
    }
    if (nextType === this.garmentType && this.hoodie) {
      return this.getMeshStats();
    }
    return this._rebuildGarment({
      detailLevel: this.detailLevel,
      garmentType: nextType,
      designOptions,
    });
  }

  /**
   * Leak-free rebuild helper shared by setDetailLevel and setGarmentType.
   * Preserves all live user customizations (colors, patterns, stickers,
   * mannequin, wireframe, rig mode, custom bone positions, active pose,
   * heatmap, cage, and gizmo) cleanly across silhouette/LOD switches.
   */
  _rebuildGarment({ detailLevel, garmentType, designOptions = null }) {
    const prevBonePositions = this.getBonePositions();
    const hadCustomBones = this._hasModifiedBones(prevBonePositions);
    const savedPose = this.activePoseId;
    const savedManualRots = {};
    for (const [k, v] of Object.entries(this.manualBoneRotations || {})) {
      savedManualRots[k] = { ...v };
    }

    if (this.transformControls) {
      this.transformControls.detach();
    }

    if (this.rig) {
      if (typeof this.rig.dispose === 'function') {
        this.rig.dispose();
      }
      this.rig = null;
    }

    if (this.hoodie) {
      if (this.hoodie.root && this.hoodie.root.parent) {
        this.hoodie.root.parent.remove(this.hoodie.root);
      }
      if (typeof this.hoodie.dispose === 'function') {
        this.hoodie.dispose();
      }
      this.hoodie = null;
    }

    this.detailLevel = detailLevel === 'hd' ? 'hd' : 'ugc';
    this.garmentType = garmentType || 'hoodie';
    const opts = designOptions ? { ...designOptions } : (this._lastDesignOptions || {});

    this.hoodie = createRobloxHoodie(THREE, this.textures, {
      ...opts,
      detailLevel: this.detailLevel,
      garmentType: this.garmentType,
      hoodUp: this.hoodUp,
      showMannequin: this.mannequinVisible,
      wireframe: this.wireframe,
    });

    this.hasHood = this.hoodie ? this.hoodie.hasHood !== false : true;
    if (!this.hasHood) {
      this.hoodUp = false;
      if (this.hoodie && typeof this.hoodie.setHoodUp === 'function') {
        this.hoodie.setHoodUp(false);
      }
    }

    if (this.hoodie && this.hoodie.root) {
      this.scene.add(this.hoodie.root);
    }

    // Re-attach R15 rig cleanly on the rebuilt garment
    this._initRigSystem({ poseId: 'bind' });

    if (hadCustomBones && this.rig && typeof this.rig.setBonePosition === 'function') {
      const prevMirror = this.boneMirror;
      if (typeof this.rig.setBoneMirror === 'function') {
        this.rig.setBoneMirror(false);
      }
      for (const [boneName, pos] of Object.entries(prevBonePositions)) {
        this.rig.setBonePosition(boneName, pos);
      }
      if (typeof this.rig.setBoneMirror === 'function') {
        this.rig.setBoneMirror(prevMirror);
      }
      if (typeof this.rig.rebindWeights === 'function') {
        this.rig.rebindWeights(this.rigSmoothness);
      }
    }

    // Restore active pose & manual pose rotations
    this.activePoseId = savedPose;
    if (this.rig && typeof this.rig.setPose === 'function') {
      this.rig.setPose(savedPose);
    }
    this.manualBoneRotations = savedManualRots;
    if (this.rig && typeof this.rig.setManualBoneRotation === 'function') {
      for (const [boneName, rot] of Object.entries(savedManualRots)) {
        if (rot.x || rot.y || rot.z) {
          this.rig.setManualBoneRotation(boneName, rot);
        }
      }
    }

    // Restore weight heatmap & gizmo attachment
    if (this.weightHeatmap && this.rig && typeof this.rig.setWeightHeatmap === 'function') {
      this.rig.setWeightHeatmap(true, this.selectedBone);
    }
    this._highlightSelectedJointMarker();
    this._syncGizmoToSelectedBone();

    return this.getMeshStats();
  }

  _hasModifiedBones(positions) {
    if (!positions || !Array.isArray(R15_BONE_DEFINITIONS)) return false;
    for (const def of R15_BONE_DEFINITIONS) {
      const p = positions[def.name];
      const d = def.defaultPosition || def.position;
      if (!p || !d) continue;
      if (
        Math.abs(p.x - d[0]) > 1e-4 ||
        Math.abs(p.y - d[1]) > 1e-4 ||
        Math.abs(p.z - d[2]) > 1e-4
      ) {
        return true;
      }
    }
    return false;
  }

  // -------------------------------------------------------------------------
  // Lighting, Stage & Design Updates
  // -------------------------------------------------------------------------

  _buildLighting() {
    const hemi = new THREE.HemisphereLight('#c7d6ff', '#161924', 0.42);
    hemi.position.set(0, 6, 0);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight('#fff6ec', 2.35);
    key.position.set(3.2, 4.9, 3.6);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 0.8;
    key.shadow.camera.far = 14;
    const d = 2.35;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d + 0.4;
    key.shadow.camera.bottom = -d + 0.4;
    key.shadow.bias = -0.00035;
    key.shadow.normalBias = 0.018;
    key.shadow.radius = 2.6;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight('#7ea2ff', 0.82);
    fill.position.set(-3.4, 2.5, 2.3);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight('#8b8efb', 1.65);
    rim.position.set(-1.9, 3.3, -3.5);
    this.scene.add(rim);

    const accentRim = new THREE.DirectionalLight('#38bdf8', 0.55);
    accentRim.position.set(2.4, 2.1, -2.9);
    this.scene.add(accentRim);

    this.lights = { hemi, key, fill, rim, accentRim };
  }

  _buildStudioStage() {
    const stageGroup = new THREE.Group();
    stageGroup.name = 'StudioStage';

    const domeGeo = new THREE.SphereGeometry(26, 36, 24);
    const domeMat = new THREE.MeshBasicMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    this.backdropDome = new THREE.Mesh(domeGeo, domeMat);
    this.backdropDome.renderOrder = -10;
    stageGroup.add(this.backdropDome);

    const plinthGeo = new THREE.CylinderGeometry(1.16, 1.24, 0.08, 72);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#131621',
      roughness: 0.72,
      metalness: 0.25,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -0.041;
    plinth.receiveShadow = true;
    stageGroup.add(plinth);

    const rimRingGeo = new THREE.TorusGeometry(1.165, 0.0055, 12, 96);
    const rimRingMat = new THREE.MeshBasicMaterial({
      color: '#6366f1',
      transparent: true,
      opacity: 0.72,
    });
    const rimRing = new THREE.Mesh(rimRingGeo, rimRingMat);
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = -0.003;
    stageGroup.add(rimRing);

    const guideGeo = new THREE.RingGeometry(0.82, 0.827, 72);
    const guideMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.1,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const guideRing = new THREE.Mesh(guideGeo, guideMat);
    guideRing.rotation.x = -Math.PI / 2;
    guideRing.position.y = -0.0004;
    stageGroup.add(guideRing);

    const floorGeo = new THREE.CircleGeometry(9, 64);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.34 });
    const shadowFloor = new THREE.Mesh(floorGeo, floorMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -0.082;
    shadowFloor.receiveShadow = true;
    stageGroup.add(shadowFloor);

    this.scene.add(stageGroup);
    this.stage = {
      group: stageGroup,
      plinth,
      plinthMat,
      rimRing,
      rimRingMat,
      guideRing,
      guideMat,
      shadowFloor,
      floorMat,
    };
  }

  setBackdrop(mode = 'obsidian') {
    const cfg = BACKDROP_CONFIGS[mode] || BACKDROP_CONFIGS.obsidian;
    this.backdropMode = BACKDROP_CONFIGS[mode] ? mode : 'obsidian';

    const nextBackdropTex = createCycloramaTexture(cfg);
    if (this.backdropDome && this.backdropDome.material) {
      this.backdropDome.material.map = nextBackdropTex;
      this.backdropDome.material.needsUpdate = true;
    }
    if (this.backdropTexture) {
      this.backdropTexture.dispose();
    }
    this.backdropTexture = nextBackdropTex;

    this.scene.background = new THREE.Color(cfg.fogColor);
    this.scene.fog = new THREE.FogExp2(cfg.fogColor, cfg.fogDensity);
    this.scene.environmentIntensity = cfg.envIntensity;

    if (this.renderer) {
      this.renderer.toneMappingExposure = cfg.exposure;
    }

    this.lights.hemi.color.set(cfg.hemiSky);
    this.lights.hemi.groundColor.set(cfg.hemiGround);
    this.lights.hemi.intensity = cfg.hemiIntensity;

    this.lights.key.color.set(cfg.keyColor);
    this.lights.key.intensity = cfg.keyIntensity;

    this.lights.fill.color.set(cfg.fillColor);
    this.lights.fill.intensity = cfg.fillIntensity;

    this.lights.rim.color.set(cfg.rimColor);
    this.lights.rim.intensity = cfg.rimIntensity;

    this.lights.accentRim.color.set(cfg.accentRimColor);
    this.lights.accentRim.intensity = cfg.accentRimIntensity;

    this.stage.plinthMat.color.set(cfg.pedestalColor);
    this.stage.plinthMat.roughness = cfg.pedestalRoughness;
    this.stage.plinthMat.metalness = cfg.pedestalMetalness;

    this.stage.rimRingMat.color.set(cfg.ringColor);
    this.stage.rimRingMat.opacity = cfg.ringOpacity;

    this.stage.guideMat.color.set(cfg.guideRingColor);
    this.stage.guideMat.opacity = cfg.guideRingOpacity;

    this.stage.floorMat.opacity = cfg.shadowOpacity;
  }

  updateDesign(options = {}) {
    if (!this.hoodie) return;
    this._lastDesignOptions = { ...options };
    const prevTextures = this.textures;
    const nextTextures = createFabricTextures(THREE, options);

    this.hoodie.applyTextures(nextTextures, options);
    this.textures = nextTextures;

    if (prevTextures && typeof prevTextures.dispose === 'function') {
      prevTextures.dispose();
    }

    if (typeof options.hoodUp === 'boolean' && options.hoodUp !== this.hoodUp) {
      this.setHoodUp(options.hoodUp);
    }

    if (this.weightHeatmap && this.rig && typeof this.rig.setWeightHeatmap === 'function') {
      this.rig.setWeightHeatmap(true, this.selectedBone);
    }
  }

  setHoodUp(isUp) {
    this.hoodUp = this.hasHood ? Boolean(isUp) : false;
    if (this.hoodie && typeof this.hoodie.setHoodUp === 'function') {
      this.hoodie.setHoodUp(this.hoodUp);
    }
    return this.getMeshStats();
  }

  setMannequinVisible(visible) {
    this.mannequinVisible = Boolean(visible);
    if (this.hoodie && typeof this.hoodie.setMannequinVisible === 'function') {
      this.hoodie.setMannequinVisible(this.mannequinVisible);
    }
    return this.getMeshStats();
  }

  setWireframe(enabled) {
    this.wireframe = Boolean(enabled);
    if (this.hoodie && typeof this.hoodie.setWireframe === 'function') {
      this.hoodie.setWireframe(this.wireframe);
    }
  }

  setAutoRotate(enabled) {
    if (this.controls) {
      this.controls.autoRotate = Boolean(enabled);
    }
  }

  setCameraPreset(presetName = 'hero', durationMs = 560) {
    const preset = CAMERA_PRESETS[presetName] || CAMERA_PRESETS.hero;
    if (!this.camera || !this.controls) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || durationMs <= 0) {
      this.cameraAnim = null;
      this.camera.position.set(...preset.position);
      this.controls.target.set(...preset.target);
      this.controls.update();
      return;
    }

    this.cameraAnim = {
      startTime: performance.now(),
      duration: durationMs,
      fromPos: this.camera.position.clone(),
      toPos: new THREE.Vector3(...preset.position),
      fromTarget: this.controls.target.clone(),
      toTarget: new THREE.Vector3(...preset.target),
    };
  }

  resetView() {
    this.setCameraPreset('hero', 520);
  }

  getHoodieTriangleCount() {
    if (!this.hoodie) return 0;
    if (typeof this.hoodie.getHoodieTriangleCount === 'function') {
      return this.hoodie.getHoodieTriangleCount();
    }
    return countGroupStats(this.hoodie.hoodieGroup, true).triangles;
  }

  getTriangleCount() {
    return this.getHoodieTriangleCount();
  }

  getMeshStats() {
    if (!this.hoodie) {
      return {
        hoodieTriangles: 0,
        totalTriangles: 0,
        meshCount: 0,
        detailLevel: this.detailLevel,
        garmentType: this.garmentType,
        hasHood: this.hasHood,
        ugcPass: true,
      };
    }
    const hoodieStats = countGroupStats(this.hoodie.hoodieGroup, true);
    const hoodieTriangles = this.getHoodieTriangleCount();
    const totalStats = countGroupStats(this.hoodie.root, true);
    return {
      hoodieTriangles,
      totalTriangles: totalStats.triangles,
      meshCount: hoodieStats.meshes,
      detailLevel: this.detailLevel,
      garmentType: this.garmentType,
      hasHood: this.hasHood,
      ugcPass: hoodieTriangles <= 4000,
    };
  }

  captureSnapshotPNG(filename = 'roblox-3d-hoodie-studio.png') {
    if (!this.renderer || !this.scene || !this.camera) return null;

    this.controls.update();
    this.renderer.render(this.scene, this.camera);

    const dataUrl = this.renderer.domElement.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return dataUrl;
  }

  async exportGLB({
    includeRig = true,
    includeCage = false,
    includeMannequin = false,
    mergeSingleMesh = false,
    filename = 'roblox-3d-hoodie.glb',
  } = {}) {
    if (!this.hoodie) {
      throw new Error('Hoodie scene is not initialized.');
    }

    const prevWireframe = this.wireframe;
    const prevHeatmap = this.weightHeatmap;
    const prevMannequin = this.mannequinVisible;
    const wasStaticRig = this.rigMode === 'static';
    let prepared = null;

    try {
      if (prevWireframe) this.hoodie.setWireframe(false);
      if (prevHeatmap && this.rig && typeof this.rig.setWeightHeatmap === 'function') {
        this.rig.setWeightHeatmap(false);
      }
      if (includeRig && wasStaticRig && this.rig && typeof this.rig.setRigEnabled === 'function') {
        this.rig.setRigEnabled(true);
      }

      let exportTarget = null;
      if (this.rig && typeof this.rig.prepareForExport === 'function') {
        prepared = this.rig.prepareForExport({
          includeRig: Boolean(includeRig),
          includeCage: Boolean(includeCage),
          includeMannequin: Boolean(includeMannequin),
          mergeSingleMesh: Boolean(mergeSingleMesh),
        });
        exportTarget = prepared && prepared.object;
      }

      if (!exportTarget) {
        if (includeMannequin && !prevMannequin) {
          this.hoodie.setMannequinVisible(true);
        }
        exportTarget = includeMannequin ? this.hoodie.root : this.hoodie.hoodieGroup;
      }

      exportTarget.updateMatrixWorld(true);

      const exporter = new GLTFExporter();
      const options = { binary: true, onlyVisible: true };
      const result = typeof exporter.parseAsync === 'function'
        ? await exporter.parseAsync(exportTarget, options)
        : await new Promise((resolve, reject) => {
            exporter.parse(exportTarget, resolve, reject, options);
          });

      if (result instanceof ArrayBuffer) {
        const blob = new Blob([result], { type: 'model/gltf-binary' });
        triggerDownloadBlob(blob, filename);
        return { byteLength: result.byteLength, filename, includeRig: Boolean(includeRig) };
      }

      const json = JSON.stringify(result, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const fallbackName = filename.replace(/\.glb$/i, '.gltf');
      triggerDownloadBlob(blob, fallbackName);
      return { byteLength: blob.size, filename: fallbackName, includeRig: Boolean(includeRig) };
    } finally {
      if (prepared && typeof prepared.cleanup === 'function') {
        prepared.cleanup();
      }
      if (includeRig && wasStaticRig && this.rig && typeof this.rig.setRigEnabled === 'function') {
        this.rig.setRigEnabled(false);
      }
      if (!prepared && includeMannequin && !prevMannequin) {
        this.hoodie.setMannequinVisible(false);
      }
      if (prevWireframe) this.hoodie.setWireframe(true);
      if (prevHeatmap && this.rig && typeof this.rig.setWeightHeatmap === 'function') {
        this.rig.setWeightHeatmap(true, this.selectedBone);
      }
    }
  }

  exportOBJ({
    includeMannequin = false,
    includeCage = false,
    filename = 'roblox-3d-hoodie.obj',
  } = {}) {
    if (!this.hoodie) {
      throw new Error('Hoodie scene is not initialized.');
    }

    const prevWireframe = this.wireframe;
    const prevHeatmap = this.weightHeatmap;
    const prevMannequin = this.mannequinVisible;
    let prepared = null;

    try {
      if (prevWireframe) this.hoodie.setWireframe(false);
      if (prevHeatmap && this.rig && typeof this.rig.setWeightHeatmap === 'function') {
        this.rig.setWeightHeatmap(false);
      }

      let exportRoot = null;
      if (this.rig && typeof this.rig.prepareForExport === 'function') {
        prepared = this.rig.prepareForExport({
          includeRig: false,
          includeCage: Boolean(includeCage),
          includeMannequin: Boolean(includeMannequin),
        });
        exportRoot = prepared && prepared.object;
      }

      if (!exportRoot) {
        if (includeMannequin && !prevMannequin) {
          this.hoodie.setMannequinVisible(true);
        }
        const rawTarget = includeMannequin ? this.hoodie.root : this.hoodie.hoodieGroup;
        rawTarget.updateMatrixWorld(true);
        exportRoot = cloneVisibleHierarchy(rawTarget) || rawTarget;
      }

      exportRoot.updateMatrixWorld(true);

      const exporter = new OBJExporter();
      const objText = exporter.parse(exportRoot);
      const blob = new Blob([objText], { type: 'text/plain;charset=utf-8' });
      triggerDownloadBlob(blob, filename);
      return { byteLength: blob.size, filename };
    } finally {
      if (prepared && typeof prepared.cleanup === 'function') {
        prepared.cleanup();
      }
      if (!prepared && includeMannequin && !prevMannequin) {
        this.hoodie.setMannequinVisible(false);
      }
      if (prevWireframe) this.hoodie.setWireframe(true);
      if (prevHeatmap && this.rig && typeof this.rig.setWeightHeatmap === 'function') {
        this.rig.setWeightHeatmap(true, this.selectedBone);
      }
    }
  }

  _handleResize() {
    if (this.disposed || !this.renderer || !this.camera) return;
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  _startLoop() {
    this._startTime = performance.now();

    const tick = (now) => {
      if (this.disposed) return;
      this.rafId = window.requestAnimationFrame(tick);

      const elapsed = (now - this._startTime) * 0.001;
      if (this.rig && typeof this.rig.updateAnimation === 'function') {
        this.rig.updateAnimation(elapsed);
      }

      if (this.cameraAnim) {
        const animElapsed = now - this.cameraAnim.startTime;
        const t = Math.min(animElapsed / this.cameraAnim.duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);

        this.camera.position.lerpVectors(
          this.cameraAnim.fromPos,
          this.cameraAnim.toPos,
          eased
        );
        this.controls.target.lerpVectors(
          this.cameraAnim.fromTarget,
          this.cameraAnim.toTarget,
          eased
        );

        if (t >= 1) {
          this.cameraAnim = null;
        }
      }

      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  dispose() {
    this.disposed = true;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this._stickerMoveRaf !== null) {
      window.cancelAnimationFrame(this._stickerMoveRaf);
      this._stickerMoveRaf = null;
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    if (this._boundWindowResize) {
      window.removeEventListener('resize', this._boundWindowResize);
    }
    if (this.renderer && this.renderer.domElement) {
      if (this._boundPointerDown) {
        this.renderer.domElement.removeEventListener('pointerdown', this._boundPointerDown);
      }
      if (this._boundPointerUp) {
        this.renderer.domElement.removeEventListener('pointerup', this._boundPointerUp);
      }
      if (this._boundStickerPointerDown) {
        this.renderer.domElement.removeEventListener('pointerdown', this._boundStickerPointerDown, { capture: true });
      }
      if (this._boundStickerPointerMove) {
        this.renderer.domElement.removeEventListener('pointermove', this._boundStickerPointerMove);
      }
      if (this._boundStickerPointerUp) {
        this.renderer.domElement.removeEventListener('pointerup', this._boundStickerPointerUp);
        this.renderer.domElement.removeEventListener('pointercancel', this._boundStickerPointerUp);
      }
    }
    if (this.transformControls) {
      this.transformControls.detach();
      this.transformControls.dispose();
    }
    if (this.transformHelper && this.transformHelper.parent) {
      this.transformHelper.parent.remove(this.transformHelper);
    }
    if (this.boneGizmoProxy && this.boneGizmoProxy.parent) {
      this.boneGizmoProxy.parent.remove(this.boneGizmoProxy);
    }
    if (this.controls) {
      this.controls.dispose();
    }
    if (this.rig && typeof this.rig.dispose === 'function') {
      this.rig.dispose();
    }
    if (this.hoodie && typeof this.hoodie.dispose === 'function') {
      this.hoodie.dispose();
    }
    if (this.textures && typeof this.textures.dispose === 'function') {
      this.textures.dispose();
    }
    if (this.backdropTexture) {
      this.backdropTexture.dispose();
    }
    if (this.envRenderTarget) {
      this.envRenderTarget.dispose();
    }
    if (this.stage && this.stage.group) {
      this.stage.group.traverse((obj) => {
        if (obj.isMesh) {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) obj.material.dispose();
        }
      });
    }
    if (this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement && this.renderer.domElement.parentNode) {
        this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
      }
    }
  }
}
