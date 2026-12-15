import {
  GRAPHIC_PRESETS,
  GRAPHIC_STYLES,
  BASE_PATTERNS,
  STICKER_LIBRARY,
  getStickerPreviewDataURL,
  exportClassicRobloxTemplate,
} from './texture-engine.js';
import {
  StudioViewer,
  GARMENT_TYPES,
  R15_BONE_DEFINITIONS,
  POSE_PRESETS,
} from './viewer-scene.js';

const GARMENT_ICONS = {
  hoodie: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 4.2C9.6 3.2 10.8 2.8 12 2.8s2.4.4 3.5 1.4L17 6.8l3.8 2.3-1.7 4.2-2.1-.9v7.8a1.4 1.4 0 0 1-1.4 1.4H8.4A1.4 1.4 0 0 1 7 20.2v-7.8l-2.1.9-1.7-4.2L7 6.8l1.5-2.6z"/><path d="M9.7 7c.7.8 1.5 1.2 2.3 1.2s1.6-.4 2.3-1.2"/><path d="M10.4 8.2v2.4"/><path d="M13.6 8.2v2.4"/><path d="M9.6 15.6h4.8l.7 2.4H8.9l.7-2.4z"/></svg>`,
  crewneck: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.6 5.4c.9 1.3 2 2 3.4 2s2.5-.7 3.4-2L17.4 6.6l3.6 2.5-1.7 4.2-2.3-1v7.9a1.4 1.4 0 0 1-1.4 1.4H8.4A1.4 1.4 0 0 1 7 20.2v-7.9l-2.3 1L3 9.1l3.6-2.5 2-1.2z"/><path d="M8.4 6.8c1 1.4 2.2 2.1 3.6 2.1s2.6-.7 3.6-2.1"/><line x1="7.2" y1="19" x2="16.8" y2="19"/></svg>`,
  'jacket-hood': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 4.2C9.6 3.2 10.8 2.8 12 2.8s2.4.4 3.5 1.4L17 6.8l3.8 2.3-1.7 4.2-2.1-.9v7.8a1.4 1.4 0 0 1-1.4 1.4H8.4A1.4 1.4 0 0 1 7 20.2v-7.8l-2.1.9-1.7-4.2L7 6.8l1.5-2.6z"/><line x1="12" y1="7.5" x2="12" y2="21.4"/><line x1="8.7" y1="15.8" x2="10.4" y2="17.8"/><line x1="15.3" y1="15.8" x2="13.6" y2="17.8"/></svg>`,
  jacket: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4.2h6l1.8 2.4 4.2 2.5-1.7 4.2-2.3-1v7.9a1.4 1.4 0 0 1-1.4 1.4H8.4A1.4 1.4 0 0 1 7 20.2v-7.9l-2.3 1L3 9.1l4.2-2.5L9 4.2z"/><path d="M9 6.6h6"/><line x1="12" y1="6.6" x2="12" y2="21.4"/><line x1="8.7" y1="15.8" x2="10.4" y2="17.8"/><line x1="15.3" y1="15.8" x2="13.6" y2="17.8"/></svg>`,
};

const COLOR_KEYS = [
  'bodyColor',
  'sleeveColor',
  'ribColor',
  'liningColor',
  'drawstringColor',
  'pocketColor',
  'graphicColor',
];

const MODE_PANEL_TITLES = {
  garment: { left: 'ทรงเสื้อ & พรีเซ็ต', right: 'สีและผิวผ้า' },
  pattern: { left: 'คลังลายผ้า & ลายสกรีน', right: 'ตั้งค่าลายผ้า' },
  sticker: { left: 'คลังสติกเกอร์ & เลเยอร์', right: 'คุณสมบัติสติกเกอร์' },
  rig: { left: 'โครงกระดูก & ท่าทาง', right: 'ปรับแต่งกระดูก R15' },
};

const RIG_MODE_COPY = {
  auto: 'วางโครงกระดูก Roblox R15 และคำนวณน้ำหนักผิวผ้าอัตโนมัติให้แขนและลำตัวงอตามตัวละครได้ทันที',
  manual: 'ลากแกนลูกศร 3D (Gizmo) บนข้อต่อในฉาก หรือปรับพิกัด X / Y / Z ด้านล่าง แล้วกดคำนวณน้ำหนักใหม่',
  static: 'ปิดการขยับโครงกระดูก แสดงและส่งออกเฉพาะโมเดลเมชแบบนิ่ง (Static Mesh)',
};

const ZONE_LABELS_TH = {
  front: 'ด้านหน้า',
  back: 'ด้านหลัง',
  leftSleeve: 'แขนซ้าย',
  rightSleeve: 'แขนขวา',
};

const ZONE_DEFAULT_COORDS = {
  front: { x: 0.5, y: 0.4 },
  back: { x: 0.5, y: 0.5 },
  leftSleeve: { x: 0.5, y: 0.44 },
  rightSleeve: { x: 0.5, y: 0.44 },
};

const TOAST_ICONS = {
  success: `<svg class="toast-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  info: `<svg class="toast-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  error: `<svg class="toast-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
};

const LAYER_ICONS = {
  grip: `<svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><circle cx="3.5" cy="3" r="1.2"/><circle cx="8.5" cy="3" r="1.2"/><circle cx="3.5" cy="7" r="1.2"/><circle cx="8.5" cy="7" r="1.2"/><circle cx="3.5" cy="11" r="1.2"/><circle cx="8.5" cy="11" r="1.2"/></svg>`,
  moveUp: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>`,
  moveDown: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
  duplicate: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  trash: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`,
};

const DEG_TO_RAD = Math.PI / 180;

function normalizeHex(value, fallback = '#14161f') {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed.toLowerCase() : fallback;
}

function updateRangeFill(inputEl) {
  if (!inputEl) return;
  const min = parseFloat(inputEl.min) || 0;
  const max = parseFloat(inputEl.max) || 100;
  const val = parseFloat(inputEl.value);
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  inputEl.style.setProperty('--range-pct', `${Math.max(0, Math.min(100, pct)).toFixed(2)}%`);
}

function formatNumber(n) {
  return new Intl.NumberFormat('en-US').format(Math.max(0, Math.round(n || 0)));
}

function slugifyFilename(str) {
  return String(str || 'custom')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'custom';
}

function getBoneKey(boneDef) {
  return (boneDef && (boneDef.name || boneDef.id)) || '';
}

function createInitialState() {
  const firstPreset = Array.isArray(GRAPHIC_PRESETS) && GRAPHIC_PRESETS.length > 0
    ? GRAPHIC_PRESETS[0]
    : null;
  const defaults = (firstPreset && firstPreset.defaults) || {};

  return {
    presetId: firstPreset ? firstPreset.id : null,
    bodyColor: normalizeHex(defaults.bodyColor, '#14161f'),
    sleeveColor: normalizeHex(defaults.sleeveColor, '#14161f'),
    ribColor: normalizeHex(defaults.ribColor, '#0e1017'),
    liningColor: normalizeHex(defaults.liningColor, '#4f46e5'),
    drawstringColor: normalizeHex(defaults.drawstringColor, '#e2e8f0'),
    pocketColor: normalizeHex(defaults.pocketColor, '#181b26'),
    graphicId: defaults.graphicId || 'cyber-grid',
    graphicColor: normalizeHex(defaults.graphicColor, '#818cf8'),
    fabricRoughness: typeof defaults.fabricRoughness === 'number' ? defaults.fabricRoughness : 0.84,

    // Basic Pattern state
    patternId: 'none',
    patternColor: '#ffffff',
    patternOpacity: 0.35,
    patternScale: 1.0,

    // Multi-Sticker state (front, back, leftSleeve, rightSleeve)
    stickers: [],
    selectedStickerId: null,
    stickerDragMode: false,

    // Legacy single custom image compatibility
    customImage: null,
    customScale: 1.0,
    customOffsetY: 0.0,

    hoodUp: Boolean(defaults.hoodUp),
    garmentType: 'hoodie', // 'hoodie' | 'crewneck' | 'jacket-hood' | 'jacket'
    detailLevel: 'ugc', // 'ugc' (<=4,000 tris) | 'hd' (~30k tris)
    showMannequin: true,
    wireframe: false,
    autoRotate: false,
    backdrop: 'obsidian',
    cameraPreset: 'hero',

    // Rigging & Pose state
    rigMode: 'auto',
    selectedBone: 'LeftUpperArm',
    boneMirror: true,
    rigSmoothness: 0.55,
    showBones: false,
    showCage: false,
    weightHeatmap: false,
    poseId: 'bind',
    poseLeftArmDeg: 0,
    poseRightArmDeg: 0,
    poseElbowDeg: 0,

    // Workspace UI mode
    activeMode: 'garment', // 'garment' | 'pattern' | 'sticker' | 'rig'
    leftPanelOpen: true,
    rightPanelOpen: true,
    exportModalOpen: false,

    // Export options
    exportMergeSingleMesh: true,
    exportIncludeRig: true,
    exportIncludeCage: false,
    exportIncludeMannequin: false,
  };
}

class StudioApp {
  constructor() {
    this.state = createInitialState();
    this.viewer = null;
    this.designThrottleTimer = null;
    this._lastDesignApplyTime = 0;
    this._stickerIdCounter = 1;
    this._draggingStickerId = null;
    this._previewCache = new Map();
    this.dom = {};
  }

  boot() {
    this._cacheDom();
    this._renderGarmentTypes();
    this._renderPresets();
    this._renderPatterns();
    this._renderStickerLibrary();
    this._renderGraphicStyles();
    this._renderBoneList();
    this._renderPosePresets();

    this._bindModes();
    this._bindViewportControls();
    this._bindCameraControls();
    this._bindStyleControls();
    this._bindPatternControls();
    this._bindStickerControls();
    this._bindGraphicControls();
    this._bindRigControls();
    this._bindExportControls();
    this._bindKeyboardShortcuts();

    if (window.innerWidth <= 1080) {
      this.setLeftPanelOpen(false);
      this.setRightPanelOpen(false);
    }

    this.setActiveMode(this.state.activeMode);
    this._syncAllInputsFromState();
    this._initViewer();
  }

  _cacheDom() {
    this.dom = {
      shell: document.getElementById('studio-shell'),
      viewportStage: document.getElementById('viewport-stage'),
      canvasHost: document.getElementById('viewport-canvas-host'),
      loader: document.getElementById('viewport-loader'),
      brandTelemetry: document.getElementById('brand-telemetry'),
      telemetryTris: document.getElementById('telemetry-tris'),
      detailButtons: Array.from(document.querySelectorAll('[data-detail-level]')),
      toastContainer: document.getElementById('toast-container'),
      mobileScrim: document.getElementById('mobile-drawer-backdrop'),
      stickerDragBanner: document.getElementById('sticker-drag-banner'),
      btnExitStickerDrag: document.getElementById('btn-exit-sticker-drag'),

      btnHoodToggle: document.getElementById('btn-hood-toggle'),
      hoodToggleLabel: document.getElementById('hood-toggle-label'),
      btnMannequinToggle: document.getElementById('btn-mannequin-toggle'),
      btnAutoRotateToggle: document.getElementById('btn-autorotate-toggle'),
      btnWireframeToggle: document.getElementById('btn-wireframe-toggle'),
      btnBonesToggle: document.getElementById('btn-bones-toggle'),
      btnLeftPanelToggle: document.getElementById('btn-left-panel-toggle'),
      btnRightPanelToggle: document.getElementById('btn-right-panel-toggle'),
      leftPanelTitle: document.getElementById('left-panel-title'),
      rightPanelTitle: document.getElementById('right-panel-title'),
      backdropButtons: Array.from(document.querySelectorAll('[data-backdrop-opt]')),

      cameraButtons: Array.from(document.querySelectorAll('[data-cam]')),
      btnCameraReset: document.getElementById('btn-camera-reset'),

      modeButtons: Array.from(document.querySelectorAll('[data-mode]')),
      leftPanes: Array.from(document.querySelectorAll('[data-left-pane]')),
      rightPanes: Array.from(document.querySelectorAll('[data-right-pane]')),

      garmentGrid: document.getElementById('garment-grid'),
      presetGrid: document.getElementById('preset-grid'),
      btnSyncColors: document.getElementById('btn-sync-colors'),
      inputRoughness: document.getElementById('input-roughness'),
      valueRoughness: document.getElementById('value-roughness'),

      // Basic Patterns
      patternGrid: document.getElementById('pattern-grid'),
      patternEmptyHint: document.getElementById('pattern-empty-hint'),
      patternControls: document.getElementById('pattern-controls'),
      colorPatternColor: document.getElementById('color-patternColor'),
      hexPatternColor: document.getElementById('hex-patternColor'),
      quickPatternColors: Array.from(document.querySelectorAll('[data-quick-pattern-color]')),
      inputPatternOpacity: document.getElementById('input-pattern-opacity'),
      valuePatternOpacity: document.getElementById('value-pattern-opacity'),
      inputPatternScale: document.getElementById('input-pattern-scale'),
      valuePatternScale: document.getElementById('value-pattern-scale'),

      // Multi-Sticker Studio
      swStickerDragMode: document.getElementById('sw-sticker-drag-mode'),
      stickerLibraryGrid: document.getElementById('sticker-library-grid'),
      btnAddTextSticker: document.getElementById('btn-add-text-sticker'),
      btnAddImageSticker: document.getElementById('btn-add-image-sticker'),
      inputStickerImage: document.getElementById('input-sticker-image'),
      stickerCountLabel: document.getElementById('sticker-count-label'),
      btnClearAllStickers: document.getElementById('btn-clear-all-stickers'),
      stickerLayersList: document.getElementById('sticker-layers-list'),
      stickerEmptyState: document.getElementById('sticker-empty-state'),
      stickerEditorBox: document.getElementById('sticker-editor-box'),
      selectedStickerTitle: document.getElementById('selected-sticker-title'),
      btnStickerCenter: document.getElementById('btn-sticker-center'),
      stickerZoneButtons: Array.from(document.querySelectorAll('[data-sticker-zone]')),
      stickerTextControls: document.getElementById('sticker-text-controls'),
      inputStickerText: document.getElementById('input-sticker-text'),
      stickerFontButtons: Array.from(document.querySelectorAll('[data-sticker-font]')),
      stickerColorControls: document.getElementById('sticker-color-controls'),
      colorStickerColor: document.getElementById('color-stickerColor'),
      hexStickerColor: document.getElementById('hex-stickerColor'),
      quickStickerColors: Array.from(document.querySelectorAll('[data-quick-sticker-color]')),
      inputStickerX: document.getElementById('input-sticker-x'),
      valueStickerX: document.getElementById('value-sticker-x'),
      inputStickerY: document.getElementById('input-sticker-y'),
      valueStickerY: document.getElementById('value-sticker-y'),
      inputStickerScale: document.getElementById('input-sticker-scale'),
      valueStickerScale: document.getElementById('value-sticker-scale'),
      inputStickerRotation: document.getElementById('input-sticker-rotation'),
      valueStickerRotation: document.getElementById('value-sticker-rotation'),
      inputStickerOpacity: document.getElementById('input-sticker-opacity'),
      valueStickerOpacity: document.getElementById('value-sticker-opacity'),

      // Hero Graphic Print
      graphicStyleList: document.getElementById('graphic-style-list'),
      quickInkButtons: Array.from(document.querySelectorAll('[data-quick-ink]')),

      // Rig tab elements
      rigModeButtons: Array.from(document.querySelectorAll('[data-rig-mode]')),
      rigModeDesc: document.getElementById('rig-mode-desc'),
      btnRigResetAuto: document.getElementById('btn-rig-reset-auto'),
      swShowBones: document.getElementById('sw-show-bones'),
      swShowCage: document.getElementById('sw-show-cage'),
      swWeightHeatmap: document.getElementById('sw-weight-heatmap'),
      heatmapLegend: document.getElementById('heatmap-legend'),
      rigBonesSection: document.getElementById('rig-bones-section'),
      rigPosePresetsSection: document.getElementById('rig-pose-presets-section'),
      boneListGrid: document.getElementById('bone-list-grid'),
      manualBoneControls: document.getElementById('manual-bone-controls'),
      manualSelectedBoneLabel: document.getElementById('manual-selected-bone-label'),
      btnRigResetManual: document.getElementById('btn-rig-reset-manual'),
      swBoneMirror: document.getElementById('sw-bone-mirror'),
      inputBoneX: document.getElementById('input-bone-x'),
      valueBoneX: document.getElementById('value-bone-x'),
      inputBoneY: document.getElementById('input-bone-y'),
      valueBoneY: document.getElementById('value-bone-y'),
      inputBoneZ: document.getElementById('input-bone-z'),
      valueBoneZ: document.getElementById('value-bone-z'),
      inputRigSmoothness: document.getElementById('input-rig-smoothness'),
      valueRigSmoothness: document.getElementById('value-rig-smoothness'),
      btnRigRebind: document.getElementById('btn-rig-rebind'),
      rigPoseSection: document.getElementById('rig-pose-section'),
      posePresetGrid: document.getElementById('pose-preset-grid'),
      btnPoseReset: document.getElementById('btn-pose-reset'),
      inputPoseLeftArm: document.getElementById('input-pose-left-arm'),
      valuePoseLeftArm: document.getElementById('value-pose-left-arm'),
      inputPoseRightArm: document.getElementById('input-pose-right-arm'),
      valuePoseRightArm: document.getElementById('value-pose-right-arm'),
      inputPoseElbow: document.getElementById('input-pose-elbow'),
      valuePoseElbow: document.getElementById('value-pose-elbow'),

      // Export Modal elements
      exportModal: document.getElementById('export-modal'),
      btnOpenExportModal: document.getElementById('btn-open-export-modal'),
      btnCloseExportModal: document.getElementById('btn-close-export-modal'),
      ugcBudgetCard: document.getElementById('ugc-budget-card'),
      ugcBudgetCount: document.getElementById('ugc-budget-count'),
      ugcBudgetFill: document.getElementById('ugc-budget-fill'),
      ugcBudgetIconPass: document.getElementById('ugc-budget-icon-pass'),
      ugcBudgetIconWarn: document.getElementById('ugc-budget-icon-warn'),
      ugcBudgetStatusText: document.getElementById('ugc-budget-status-text'),
      btnExportSwitchUgc: document.getElementById('btn-export-switch-ugc'),
      swExportSingleMesh: document.getElementById('sw-export-single-mesh'),
      swExportRig: document.getElementById('sw-export-rig'),
      swExportCage: document.getElementById('sw-export-cage'),
      swExportMannequin: document.getElementById('sw-export-mannequin'),
      btnExportGlb: document.getElementById('btn-export-glb'),
      btnExportGlbLabel: document.getElementById('btn-export-glb-label'),
      btnExportObj: document.getElementById('btn-export-obj'),
      btnExportClassic: document.getElementById('btn-export-classic'),
      btnExportSnapshot: document.getElementById('btn-export-snapshot'),

      colorInputs: {},
      hexLabels: {},
    };

    for (const key of COLOR_KEYS) {
      this.dom.colorInputs[key] = document.getElementById(`color-${key}`);
      this.dom.hexLabels[key] = document.getElementById(`hex-${key}`);
    }
  }

  _initViewer() {
    try {
      this.viewer = new StudioViewer(this.dom.canvasHost);
      const stats = this.viewer.init(this.state, {
        onBoneSelect: (boneName) => {
          this.state.selectedBone = boneName;
          this._syncBoneSelectionUI();
          this._syncBoneCoordinateSliders();
        },
        onBonePositionChange: (boneName, positions) => {
          if (boneName === this.state.selectedBone) {
            this._syncBoneCoordinateSliders(positions);
          }
        },
        onBoneDragEnd: (boneName, positions) => {
          this._syncBoneCoordinateSliders(positions);
          this.showToast(`อัปเดตตำแหน่ง ${boneName} และคำนวณน้ำหนักผิวผ้าแล้ว`, 'info');
        },
        onStickerPlacement: (payload) => {
          this._handleDirect3DStickerPlacement(payload);
        },
      });
      this._updateTelemetry(stats);
      this._syncBoneCoordinateSliders();
      window.requestAnimationFrame(() => {
        this.dom.loader.classList.add('is-hidden');
      });
    } catch (error) {
      console.error('Failed to initialize Roblox 3D Hoodie Studio:', error);
      const label = this.dom.loader.querySelector('.loader-label');
      if (label) {
        label.textContent = 'ไม่สามารถเปิด WebGL 3D ได้ กรุณาเปิดผ่าน HTTP Server';
      }
      this.showToast('เกิดข้อผิดพลาดในการโหลดฉาก 3D', 'error');
    }

    window.addEventListener('beforeunload', () => {
      if (this.viewer) this.viewer.dispose();
    });
  }

  _updateTelemetry(stats) {
    if (!stats) return;
    const tris = stats.hoodieTriangles || 0;
    const ugcPass = tris <= 4000;

    if (this.dom.brandTelemetry) {
      this.dom.brandTelemetry.classList.toggle('is-ugc-pass', ugcPass);
      this.dom.brandTelemetry.classList.toggle('is-hd-mode', !ugcPass);
    }
    if (this.dom.telemetryTris) {
      this.dom.telemetryTris.textContent = ugcPass
        ? `${formatNumber(tris)} / 4,000 Tris`
        : `${formatNumber(tris)} Tris · HD`;
    }

    // Sync Export Tab UGC Triangle Budget Card
    if (this.dom.ugcBudgetCard) {
      this.dom.ugcBudgetCard.classList.toggle('is-over-budget', !ugcPass);
    }
    if (this.dom.ugcBudgetCount) {
      this.dom.ugcBudgetCount.textContent = `${formatNumber(tris)} / 4,000 Tris`;
    }
    if (this.dom.ugcBudgetFill) {
      const pct = Math.min(100, Math.max(4, (tris / 4000) * 100));
      this.dom.ugcBudgetFill.style.width = `${pct.toFixed(1)}%`;
    }
    if (this.dom.ugcBudgetIconPass) {
      this.dom.ugcBudgetIconPass.toggleAttribute('hidden', !ugcPass);
      this.dom.ugcBudgetIconPass.style.display = ugcPass ? '' : 'none';
    }
    if (this.dom.ugcBudgetIconWarn) {
      this.dom.ugcBudgetIconWarn.toggleAttribute('hidden', ugcPass);
      this.dom.ugcBudgetIconWarn.style.display = ugcPass ? 'none' : '';
    }
    if (this.dom.ugcBudgetStatusText) {
      this.dom.ugcBudgetStatusText.textContent = ugcPass
        ? 'ผ่านเกณฑ์ Roblox UGC Marketplace'
        : 'โหมด Studio HD · สลับเป็น UGC ≤4K ก่อนลงขาย';
    }
    if (this.dom.btnExportSwitchUgc) {
      this.dom.btnExportSwitchUgc.hidden = ugcPass;
    }
  }

  /**
   * Leading + trailing throttle (~36ms) so continuous 3D sticker drags and slider
   * scrubs update smoothly in real time without GPU texture pile-up.
   */
  _scheduleDesignUpdate(immediate = false) {
    const apply = () => {
      this._lastDesignApplyTime = performance.now();
      if (!this.viewer) return;
      this.viewer.updateDesign(this.state);
      this._updateTelemetry(this.viewer.getMeshStats());
    };

    if (immediate) {
      if (this.designThrottleTimer) {
        window.clearTimeout(this.designThrottleTimer);
        this.designThrottleTimer = null;
      }
      apply();
      return;
    }

    const now = performance.now();
    const elapsed = now - this._lastDesignApplyTime;
    const interval = 36;

    if (elapsed >= interval) {
      if (this.designThrottleTimer) {
        window.clearTimeout(this.designThrottleTimer);
        this.designThrottleTimer = null;
      }
      apply();
    } else if (!this.designThrottleTimer) {
      this.designThrottleTimer = window.setTimeout(() => {
        this.designThrottleTimer = null;
        apply();
      }, interval - elapsed);
    }
  }

  _getPresetPreview(presetId, color = '#e2e8f0') {
    const cacheKey = `${presetId}:${color}`;
    if (this._previewCache.has(cacheKey)) {
      return this._previewCache.get(cacheKey);
    }
    if (typeof getStickerPreviewDataURL !== 'function') return '';
    const url = getStickerPreviewDataURL(presetId, color);
    this._previewCache.set(cacheKey, url);
    return url;
  }

  // -------------------------------------------------------------------------
  // Dynamic List Renderers
  // -------------------------------------------------------------------------

  _getActiveGarmentDef() {
    if (!Array.isArray(GARMENT_TYPES)) {
      return { id: this.state.garmentType, name: 'Pullover Hoodie', nameTh: 'เสื้อฮู้ด', hasHood: true };
    }
    return (
      GARMENT_TYPES.find((g) => g.id === this.state.garmentType) ||
      GARMENT_TYPES[0] || { id: 'hoodie', name: 'Pullover Hoodie', nameTh: 'เสื้อฮู้ด', hasHood: true }
    );
  }

  _renderGarmentTypes() {
    const container = this.dom.garmentGrid;
    if (!container || !Array.isArray(GARMENT_TYPES)) return;
    container.innerHTML = '';

    for (const g of GARMENT_TYPES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'garment-card';
      btn.dataset.garmentId = g.id;
      btn.setAttribute('aria-pressed', String(this.state.garmentType === g.id));

      const iconSvg = GARMENT_ICONS[g.id] || GARMENT_ICONS.hoodie;
      btn.innerHTML = `
        <span class="garment-icon-box">${iconSvg}</span>
        <span class="garment-card-copy">
          <span class="garment-card-th">${g.nameTh || g.name}</span>
          <span class="garment-card-en">${g.name}</span>
        </span>
      `;

      btn.addEventListener('click', () => {
        this.setGarmentType(g.id);
      });

      container.appendChild(btn);
    }
  }

  _syncGarmentSelection() {
    if (!this.dom.garmentGrid) return;
    this.dom.garmentGrid.querySelectorAll('.garment-card').forEach((card) => {
      card.setAttribute('aria-pressed', String(card.dataset.garmentId === this.state.garmentType));
    });
  }

  _renderPresets() {
    const container = this.dom.presetGrid;
    if (!container || !Array.isArray(GRAPHIC_PRESETS)) return;
    container.innerHTML = '';

    for (const preset of GRAPHIC_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-card';
      btn.dataset.presetId = preset.id;
      btn.setAttribute('aria-pressed', String(this.state.presetId === preset.id));

      const swatchesHtml = (preset.swatch || [])
        .slice(0, 3)
        .map((hex) => `<span class="preset-dot" style="background-color:${hex};" aria-hidden="true"></span>`)
        .join('');

      const metaParts = [preset.nameTh, preset.badge].filter(Boolean).join(' · ');

      btn.innerHTML = `
        <span class="preset-info">
          <span class="preset-name-row">
            <span class="preset-name">${preset.name}</span>
          </span>
          <span class="preset-meta">${metaParts}</span>
        </span>
        <span class="preset-swatches">${swatchesHtml}</span>
      `;

      btn.addEventListener('click', () => this.applyPreset(preset));
      container.appendChild(btn);
    }
  }

  _renderPatterns() {
    const container = this.dom.patternGrid;
    if (!container || !Array.isArray(BASE_PATTERNS)) return;
    container.innerHTML = '';

    for (const pat of BASE_PATTERNS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pattern-pill';
      btn.dataset.patternId = pat.id;
      btn.setAttribute('aria-pressed', String(this.state.patternId === pat.id));

      btn.innerHTML = `
        <span class="pattern-pill-th">${pat.nameTh || pat.name}</span>
        <span class="pattern-pill-en">${pat.name}</span>
      `;

      btn.addEventListener('click', () => {
        this.state.patternId = pat.id;
        this._syncPatternUI();
        this._scheduleDesignUpdate(true);
      });

      container.appendChild(btn);
    }
  }

  _renderStickerLibrary() {
    const container = this.dom.stickerLibraryGrid;
    if (!container || !Array.isArray(STICKER_LIBRARY)) return;
    container.innerHTML = '';

    for (const item of STICKER_LIBRARY) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-tile';
      btn.dataset.stickerPresetId = item.id;
      btn.title = `${item.nameTh} (${item.name})`;

      const previewUrl = this._getPresetPreview(item.id, '#e2e8f0');
      btn.innerHTML = `
        <img class="sticker-tile-img" src="${previewUrl}" alt="${item.name}">
        <span class="sticker-tile-label">${item.nameTh || item.name}</span>
      `;

      btn.addEventListener('click', () => {
        this.addPresetSticker(item);
      });

      container.appendChild(btn);
    }
  }

  _renderStickerLayers() {
    const container = this.dom.stickerLayersList;
    if (!container) return;

    const count = this.state.stickers.length;
    if (this.dom.stickerCountLabel) {
      this.dom.stickerCountLabel.textContent = `${count} ชิ้น`;
    }
    if (this.dom.btnClearAllStickers) {
      this.dom.btnClearAllStickers.hidden = count === 0;
    }

    container.innerHTML = '';

    if (count === 0) {
      const empty = document.createElement('div');
      empty.className = 'sticker-layers-empty';
      empty.textContent = 'ยังไม่มีสติกเกอร์ แตะไอคอนด้านบน เพิ่มข้อความ หรืออัปโหลดรูปเพื่อเริ่มติดบนเสื้อ';
      container.appendChild(empty);
      return;
    }

    // Show topmost layer at the top of the list (Figma / Photoshop convention)
    const reversed = [...this.state.stickers].reverse();
    const total = this.state.stickers.length;
    for (let uiIdx = 0; uiIdx < reversed.length; uiIdx++) {
      const sticker = reversed[uiIdx];
      const paintIdx = total - 1 - uiIdx;
      const isTopmost = paintIdx >= total - 1;
      const isBottommost = paintIdx <= 0;

      const row = document.createElement('div');
      row.className = 'sticker-layer-row';
      row.dataset.stickerId = sticker.id;
      row.draggable = true;
      if (sticker.id === this.state.selectedStickerId) {
        row.classList.add('is-selected');
      }

      const grip = document.createElement('span');
      grip.className = 'sticker-drag-grip';
      grip.title = 'ลากเพื่อย้ายลำดับเลเยอร์';
      grip.innerHTML = LAYER_ICONS.grip;

      const thumb = document.createElement('span');
      thumb.className = 'sticker-layer-thumb';
      if (sticker.type === 'preset') {
        const img = document.createElement('img');
        img.src = this._getPresetPreview(sticker.presetId, sticker.color || '#f8fafc');
        img.alt = sticker.label || '';
        img.draggable = false;
        thumb.appendChild(img);
      } else if (sticker.type === 'image' && sticker.imageUrl) {
        const img = document.createElement('img');
        img.src = sticker.imageUrl;
        img.alt = sticker.label || '';
        img.draggable = false;
        thumb.appendChild(img);
      } else {
        thumb.textContent = 'T';
      }

      const meta = document.createElement('span');
      meta.className = 'sticker-layer-meta';
      const nameSpan = document.createElement('span');
      nameSpan.className = 'sticker-layer-name';
      nameSpan.textContent = sticker.type === 'text'
        ? (sticker.text || 'ข้อความ')
        : (sticker.label || 'สติกเกอร์');
      const zoneSpan = document.createElement('span');
      zoneSpan.className = 'sticker-layer-zone';
      zoneSpan.textContent = ZONE_LABELS_TH[sticker.zone] || sticker.zone;
      meta.appendChild(nameSpan);
      meta.appendChild(zoneSpan);

      const actions = document.createElement('span');
      actions.className = 'sticker-layer-actions';

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'layer-icon-btn';
      upBtn.dataset.layerAction = 'up';
      upBtn.disabled = isTopmost;
      upBtn.title = 'เลื่อนขึ้นบน (Bring Forward)';
      upBtn.setAttribute('aria-label', 'เลื่อนขึ้นบน');
      upBtn.innerHTML = LAYER_ICONS.moveUp;
      upBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.moveStickerLayer(sticker.id, 1);
      });

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'layer-icon-btn';
      downBtn.dataset.layerAction = 'down';
      downBtn.disabled = isBottommost;
      downBtn.title = 'เลื่อนลงล่าง (Send Backward)';
      downBtn.setAttribute('aria-label', 'เลื่อนลงล่าง');
      downBtn.innerHTML = LAYER_ICONS.moveDown;
      downBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.moveStickerLayer(sticker.id, -1);
      });

      const dupBtn = document.createElement('button');
      dupBtn.type = 'button';
      dupBtn.className = 'layer-icon-btn';
      dupBtn.dataset.layerAction = 'duplicate';
      dupBtn.title = 'ทำซ้ำสติกเกอร์';
      dupBtn.setAttribute('aria-label', 'ทำซ้ำสติกเกอร์');
      dupBtn.innerHTML = LAYER_ICONS.duplicate;
      dupBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.duplicateSticker(sticker.id);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'layer-icon-btn layer-icon-btn--danger';
      delBtn.dataset.layerAction = 'delete';
      delBtn.title = 'ลบสติกเกอร์';
      delBtn.setAttribute('aria-label', 'ลบสติกเกอร์');
      delBtn.innerHTML = LAYER_ICONS.trash;
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.deleteSticker(sticker.id);
      });

      actions.appendChild(upBtn);
      actions.appendChild(downBtn);
      actions.appendChild(dupBtn);
      actions.appendChild(delBtn);

      row.appendChild(grip);
      row.appendChild(thumb);
      row.appendChild(meta);
      row.appendChild(actions);

      row.addEventListener('click', () => {
        this.selectSticker(sticker.id, true);
      });

      // HTML5 Drag-and-Drop Reordering
      row.addEventListener('dragstart', (e) => {
        this._draggingStickerId = sticker.id;
        row.classList.add('is-dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', sticker.id);
        }
      });

      row.addEventListener('dragover', (e) => {
        const draggedId = this._draggingStickerId || (e.dataTransfer && e.dataTransfer.getData('text/plain'));
        if (!draggedId || draggedId === sticker.id) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';

        const rect = row.getBoundingClientRect();
        const isTopHalf = e.clientY < rect.top + rect.height * 0.5;
        row.classList.toggle('is-drag-over-top', isTopHalf);
        row.classList.toggle('is-drag-over-bottom', !isTopHalf);
      });

      row.addEventListener('dragleave', (e) => {
        if (!row.contains(e.relatedTarget)) {
          row.classList.remove('is-drag-over-top', 'is-drag-over-bottom');
        }
      });

      row.addEventListener('drop', (e) => {
        e.preventDefault();
        const draggedId = this._draggingStickerId || (e.dataTransfer && e.dataTransfer.getData('text/plain'));
        const rect = row.getBoundingClientRect();
        const position = e.clientY < rect.top + rect.height * 0.5 ? 'top' : 'bottom';
        row.classList.remove('is-drag-over-top', 'is-drag-over-bottom');
        this._draggingStickerId = null;

        if (draggedId && draggedId !== sticker.id) {
          this.reorderStickerByDrop(draggedId, sticker.id, position);
        }
      });

      row.addEventListener('dragend', () => {
        this._draggingStickerId = null;
        row.classList.remove('is-dragging');
        container.querySelectorAll('.sticker-layer-row').forEach((el) => {
          el.classList.remove('is-drag-over-top', 'is-drag-over-bottom');
        });
      });

      container.appendChild(row);
    }
  }

  _renderGraphicStyles() {
    const container = this.dom.graphicStyleList;
    if (!container || !Array.isArray(GRAPHIC_STYLES)) return;
    container.innerHTML = '';

    for (const style of GRAPHIC_STYLES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'graphic-option';
      btn.dataset.graphicId = style.id;
      btn.setAttribute('aria-pressed', String(this.state.graphicId === style.id));

      btn.innerHTML = `
        <span class="graphic-option-title">${style.nameTh || style.name}</span>
        <span class="graphic-option-sub">${style.name}</span>
      `;

      btn.addEventListener('click', () => {
        this.state.graphicId = style.id;
        this.state.presetId = null;
        this._syncGraphicSelection();
        this._syncGarmentSelection();
    this._syncPresetSelection();
        this._scheduleDesignUpdate(true);
      });

      container.appendChild(btn);
    }
  }

  _renderBoneList() {
    const container = this.dom.boneListGrid;
    if (!container || !Array.isArray(R15_BONE_DEFINITIONS)) return;
    container.innerHTML = '';

    for (const def of R15_BONE_DEFINITIONS) {
      const boneName = getBoneKey(def);
      if (!boneName) continue;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bone-btn';
      btn.dataset.boneName = boneName;
      btn.setAttribute('aria-pressed', String(this.state.selectedBone === boneName));

      btn.innerHTML = `
        <span class="bone-btn-th">${def.labelTh || boneName}</span>
        <span class="bone-btn-id">${boneName}</span>
      `;

      btn.addEventListener('click', () => {
        this.selectBone(boneName);
      });

      container.appendChild(btn);
    }
  }

  _renderPosePresets() {
    const container = this.dom.posePresetGrid;
    if (!container || !Array.isArray(POSE_PRESETS)) return;
    container.innerHTML = '';

    for (const pose of POSE_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pose-pill';
      btn.dataset.poseId = pose.id;
      btn.setAttribute('aria-pressed', String(this.state.poseId === pose.id));
      btn.textContent = pose.nameTh || pose.name;

      btn.addEventListener('click', () => {
        this.selectPosePreset(pose.id);
      });

      container.appendChild(btn);
    }
  }

  // -------------------------------------------------------------------------
  // State Synchronizers
  // -------------------------------------------------------------------------

  applyPreset(preset) {
    if (!preset || !preset.defaults) return;
    const d = preset.defaults;

    this.state.presetId = preset.id;
    this.state.bodyColor = normalizeHex(d.bodyColor, this.state.bodyColor);
    this.state.sleeveColor = normalizeHex(d.sleeveColor, this.state.sleeveColor);
    this.state.ribColor = normalizeHex(d.ribColor, this.state.ribColor);
    this.state.liningColor = normalizeHex(d.liningColor, this.state.liningColor);
    this.state.drawstringColor = normalizeHex(d.drawstringColor, this.state.drawstringColor);
    this.state.pocketColor = normalizeHex(d.pocketColor, this.state.pocketColor);
    this.state.graphicId = d.graphicId || 'none';
    this.state.graphicColor = normalizeHex(d.graphicColor, this.state.graphicColor);
    this.state.patternId = d.patternId || 'none';
    if (typeof d.fabricRoughness === 'number') {
      this.state.fabricRoughness = d.fabricRoughness;
    }
    if (typeof d.hoodUp === 'boolean') {
      const hasHood = this._getActiveGarmentDef().hasHood !== false;
      this.state.hoodUp = hasHood ? d.hoodUp : false;
    }

    this._syncAllInputsFromState();
    this._scheduleDesignUpdate(true);
    this.showToast(`ใช้พรีเซ็ต ${preset.name} (${preset.nameTh})`, 'info');
  }

  _syncAllInputsFromState() {
    for (const key of COLOR_KEYS) {
      const input = this.dom.colorInputs[key];
      const hexLabel = this.dom.hexLabels[key];
      const val = this.state[key];
      if (input) input.value = val;
      if (hexLabel) hexLabel.textContent = val.toUpperCase();
    }

    if (this.dom.inputRoughness) {
      this.dom.inputRoughness.value = this.state.fabricRoughness.toFixed(2);
      updateRangeFill(this.dom.inputRoughness);
    }
    if (this.dom.valueRoughness) {
      this.dom.valueRoughness.textContent = this.state.fabricRoughness.toFixed(2);
    }

    this._syncGarmentSelection();
    this._syncPresetSelection();
    this._syncPatternUI();
    this._syncStickerStudioUI();
    this._syncGraphicSelection();
    this._syncHoodButton();
    this._syncViewportToggleButtons();
    this._syncRigUI();
    this._syncExportUI();
  }

  _syncPresetSelection() {
    if (!this.dom.presetGrid) return;
    this.dom.presetGrid.querySelectorAll('.preset-card').forEach((card) => {
      card.setAttribute('aria-pressed', String(card.dataset.presetId === this.state.presetId));
    });
  }

  _syncPatternUI() {
    if (this.dom.patternGrid) {
      this.dom.patternGrid.querySelectorAll('.pattern-pill').forEach((pill) => {
        pill.setAttribute('aria-pressed', String(pill.dataset.patternId === this.state.patternId));
      });
    }
    const hasPattern = this.state.patternId !== 'none';
    if (this.dom.patternEmptyHint) {
      this.dom.patternEmptyHint.hidden = hasPattern;
    }
    if (this.dom.patternControls) {
      this.dom.patternControls.hidden = !hasPattern;
    }
    if (this.dom.colorPatternColor) {
      this.dom.colorPatternColor.value = this.state.patternColor;
    }
    if (this.dom.hexPatternColor) {
      this.dom.hexPatternColor.textContent = this.state.patternColor.toUpperCase();
    }
    if (this.dom.inputPatternOpacity) {
      this.dom.inputPatternOpacity.value = this.state.patternOpacity.toFixed(2);
      updateRangeFill(this.dom.inputPatternOpacity);
    }
    if (this.dom.valuePatternOpacity) {
      this.dom.valuePatternOpacity.textContent = `${Math.round(this.state.patternOpacity * 100)}%`;
    }
    if (this.dom.inputPatternScale) {
      this.dom.inputPatternScale.value = this.state.patternScale.toFixed(2);
      updateRangeFill(this.dom.inputPatternScale);
    }
    if (this.dom.valuePatternScale) {
      this.dom.valuePatternScale.textContent = `${Math.round(this.state.patternScale * 100)}%`;
    }
  }

  _getSelectedSticker() {
    if (!this.state.selectedStickerId) return null;
    return this.state.stickers.find((s) => s.id === this.state.selectedStickerId) || null;
  }

  _syncStickerStudioUI() {
    if (this.dom.swStickerDragMode) {
      this.dom.swStickerDragMode.setAttribute('aria-checked', String(this.state.stickerDragMode));
    }
    if (this.dom.stickerDragBanner) {
      this.dom.stickerDragBanner.hidden = !this.state.stickerDragMode;
    }

    this._renderStickerLayers();
    this._syncSelectedStickerEditor();
  }

  _syncSelectedStickerEditor() {
    const sticker = this._getSelectedSticker();
    if (!this.dom.stickerEditorBox) return;

    if (!sticker) {
      this.dom.stickerEditorBox.hidden = true;
      if (this.dom.stickerEmptyState) this.dom.stickerEmptyState.hidden = false;
      return;
    }

    if (this.dom.stickerEmptyState) this.dom.stickerEmptyState.hidden = true;
    this.dom.stickerEditorBox.hidden = false;

    if (this.dom.selectedStickerTitle) {
      const displayName = sticker.type === 'text'
        ? (sticker.text || 'ข้อความ')
        : (sticker.label || 'สติกเกอร์');
      this.dom.selectedStickerTitle.textContent = `${displayName} · ${ZONE_LABELS_TH[sticker.zone] || sticker.zone}`;
    }

    for (const btn of this.dom.stickerZoneButtons) {
      btn.setAttribute('aria-checked', String(btn.dataset.stickerZone === sticker.zone));
    }

    const isText = sticker.type === 'text';
    const hasColor = sticker.type === 'preset' || sticker.type === 'text';

    if (this.dom.stickerTextControls) {
      this.dom.stickerTextControls.hidden = !isText;
    }
    if (isText && this.dom.inputStickerText && document.activeElement !== this.dom.inputStickerText) {
      this.dom.inputStickerText.value = sticker.text || '';
    }
    if (isText) {
      for (const btn of this.dom.stickerFontButtons) {
        btn.setAttribute('aria-checked', String(btn.dataset.stickerFont === (sticker.fontStyle || 'street')));
      }
    }

    if (this.dom.stickerColorControls) {
      this.dom.stickerColorControls.hidden = !hasColor;
    }
    if (hasColor) {
      const hex = normalizeHex(sticker.color, '#f8fafc');
      if (this.dom.colorStickerColor) this.dom.colorStickerColor.value = hex;
      if (this.dom.hexStickerColor) this.dom.hexStickerColor.textContent = hex.toUpperCase();
    }

    this._syncSelectedStickerSliders(sticker);
  }

  _syncSelectedStickerSliders(sticker) {
    if (!sticker) return;

    if (this.dom.inputStickerX) {
      this.dom.inputStickerX.value = Number(sticker.x).toFixed(2);
      updateRangeFill(this.dom.inputStickerX);
    }
    if (this.dom.valueStickerX) {
      this.dom.valueStickerX.textContent = `${Math.round(sticker.x * 100)}%`;
    }

    if (this.dom.inputStickerY) {
      this.dom.inputStickerY.value = Number(sticker.y).toFixed(2);
      updateRangeFill(this.dom.inputStickerY);
    }
    if (this.dom.valueStickerY) {
      this.dom.valueStickerY.textContent = `${Math.round(sticker.y * 100)}%`;
    }

    if (this.dom.inputStickerScale) {
      this.dom.inputStickerScale.value = Number(sticker.scale).toFixed(2);
      updateRangeFill(this.dom.inputStickerScale);
    }
    if (this.dom.valueStickerScale) {
      this.dom.valueStickerScale.textContent = `${Math.round(sticker.scale * 100)}%`;
    }

    if (this.dom.inputStickerRotation) {
      this.dom.inputStickerRotation.value = String(Math.round(sticker.rotation || 0));
      updateRangeFill(this.dom.inputStickerRotation);
    }
    if (this.dom.valueStickerRotation) {
      this.dom.valueStickerRotation.textContent = `${Math.round(sticker.rotation || 0)}°`;
    }

    if (this.dom.inputStickerOpacity) {
      this.dom.inputStickerOpacity.value = Number(sticker.opacity).toFixed(2);
      updateRangeFill(this.dom.inputStickerOpacity);
    }
    if (this.dom.valueStickerOpacity) {
      this.dom.valueStickerOpacity.textContent = `${Math.round(sticker.opacity * 100)}%`;
    }
  }

  _syncGraphicSelection() {
    if (!this.dom.graphicStyleList) return;
    this.dom.graphicStyleList.querySelectorAll('.graphic-option').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.graphicId === this.state.graphicId));
    });
  }

  _syncHoodButton() {
    const hasHood = this._getActiveGarmentDef().hasHood !== false;
    if (!hasHood) {
      this.state.hoodUp = false;
    }
    if (this.dom.btnHoodToggle) {
      this.dom.btnHoodToggle.disabled = !hasHood;
      this.dom.btnHoodToggle.title = hasHood ? 'สวมฮู้ด / ถอดฮู้ด (H)' : 'ทรงนี้ไม่มีฮู้ด';
      this.dom.btnHoodToggle.setAttribute('aria-pressed', String(hasHood && this.state.hoodUp));
    }
    if (this.dom.hoodToggleLabel) {
      this.dom.hoodToggleLabel.textContent = !hasHood
        ? 'ไม่มีฮู้ด'
        : (this.state.hoodUp ? 'สวมฮู้ด' : 'ฮู้ดลง');
    }
  }

  _syncViewportToggleButtons() {
    if (this.dom.btnMannequinToggle) {
      this.dom.btnMannequinToggle.setAttribute('aria-pressed', String(this.state.showMannequin));
    }
    if (this.dom.btnAutoRotateToggle) {
      this.dom.btnAutoRotateToggle.setAttribute('aria-pressed', String(this.state.autoRotate));
    }
    if (this.dom.btnWireframeToggle) {
      this.dom.btnWireframeToggle.setAttribute('aria-pressed', String(this.state.wireframe));
    }
    if (this.dom.btnBonesToggle) {
      this.dom.btnBonesToggle.setAttribute('aria-pressed', String(this.state.showBones));
    }
    for (const btn of this.dom.backdropButtons) {
      btn.setAttribute('aria-checked', String(btn.dataset.backdropOpt === this.state.backdrop));
    }
    for (const btn of this.dom.detailButtons) {
      btn.setAttribute('aria-checked', String(btn.dataset.detailLevel === this.state.detailLevel));
    }
  }

  _syncRigUI() {
    for (const btn of this.dom.rigModeButtons) {
      btn.setAttribute('aria-checked', String(btn.dataset.rigMode === this.state.rigMode));
    }
    if (this.dom.rigModeDesc) {
      this.dom.rigModeDesc.textContent = RIG_MODE_COPY[this.state.rigMode] || RIG_MODE_COPY.auto;
    }

    const isStatic = this.state.rigMode === 'static';
    const isManual = this.state.rigMode === 'manual';

    if (this.dom.btnRigResetAuto) {
      this.dom.btnRigResetAuto.hidden = isStatic;
    }
    if (this.dom.manualBoneControls) {
      this.dom.manualBoneControls.hidden = !isManual;
    }
    if (this.dom.rigBonesSection) {
      this.dom.rigBonesSection.classList.toggle('is-section-dimmed', isStatic);
    }
    if (this.dom.rigPosePresetsSection) {
      this.dom.rigPosePresetsSection.classList.toggle('is-section-dimmed', isStatic);
    }
    if (this.dom.rigPoseSection) {
      this.dom.rigPoseSection.classList.toggle('is-section-dimmed', isStatic);
    }

    if (this.dom.swShowBones) {
      this.dom.swShowBones.setAttribute('aria-checked', String(this.state.showBones));
    }
    if (this.dom.swShowCage) {
      this.dom.swShowCage.setAttribute('aria-checked', String(this.state.showCage));
    }
    if (this.dom.swWeightHeatmap) {
      this.dom.swWeightHeatmap.setAttribute('aria-checked', String(this.state.weightHeatmap));
    }
    if (this.dom.heatmapLegend) {
      this.dom.heatmapLegend.hidden = !this.state.weightHeatmap;
    }
    if (this.dom.swBoneMirror) {
      this.dom.swBoneMirror.setAttribute('aria-checked', String(this.state.boneMirror));
    }
    if (this.dom.inputRigSmoothness) {
      this.dom.inputRigSmoothness.value = this.state.rigSmoothness.toFixed(2);
      updateRangeFill(this.dom.inputRigSmoothness);
    }
    if (this.dom.valueRigSmoothness) {
      this.dom.valueRigSmoothness.textContent = this.state.rigSmoothness.toFixed(2);
    }

    this._syncBoneSelectionUI();
    this._syncPoseSelectionUI();
    this._syncPoseSlidersUI();
    this._syncViewportToggleButtons();
  }

  _syncBoneSelectionUI() {
    if (this.dom.boneListGrid) {
      this.dom.boneListGrid.querySelectorAll('.bone-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.boneName === this.state.selectedBone));
      });
    }
    if (this.dom.manualSelectedBoneLabel) {
      const def = Array.isArray(R15_BONE_DEFINITIONS)
        ? R15_BONE_DEFINITIONS.find((b) => getBoneKey(b) === this.state.selectedBone)
        : null;
      this.dom.manualSelectedBoneLabel.textContent = def
        ? `${def.labelTh} (${this.state.selectedBone})`
        : this.state.selectedBone;
    }
  }

  _syncBoneCoordinateSliders(providedPositions = null) {
    if (!this.viewer && !providedPositions) return;
    const positions = providedPositions || (this.viewer ? this.viewer.getBonePositions() : null);
    const pos = positions && positions[this.state.selectedBone];
    if (!pos) return;

    const pairs = [
      [this.dom.inputBoneX, this.dom.valueBoneX, pos.x],
      [this.dom.inputBoneY, this.dom.valueBoneY, pos.y],
      [this.dom.inputBoneZ, this.dom.valueBoneZ, pos.z],
    ];
    for (const [input, label, val] of pairs) {
      if (input) {
        input.value = Number(val).toFixed(3);
        updateRangeFill(input);
      }
      if (label) {
        label.textContent = Number(val).toFixed(3);
      }
    }
  }

  _syncPoseSelectionUI() {
    if (!this.dom.posePresetGrid) return;
    this.dom.posePresetGrid.querySelectorAll('.pose-pill').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.poseId === this.state.poseId));
    });
  }

  _syncPoseSlidersUI() {
    const sets = [
      [this.dom.inputPoseLeftArm, this.dom.valuePoseLeftArm, this.state.poseLeftArmDeg],
      [this.dom.inputPoseRightArm, this.dom.valuePoseRightArm, this.state.poseRightArmDeg],
      [this.dom.inputPoseElbow, this.dom.valuePoseElbow, this.state.poseElbowDeg],
    ];
    for (const [input, label, deg] of sets) {
      if (input) {
        input.value = String(deg);
        updateRangeFill(input);
      }
      if (label) {
        label.textContent = `${deg}°`;
      }
    }
  }

  _syncExportUI() {
    if (this.dom.swExportSingleMesh) {
      this.dom.swExportSingleMesh.setAttribute('aria-checked', String(this.state.exportMergeSingleMesh));
    }
    if (this.dom.swExportRig) {
      this.dom.swExportRig.setAttribute('aria-checked', String(this.state.exportIncludeRig));
    }
    if (this.dom.swExportCage) {
      this.dom.swExportCage.setAttribute('aria-checked', String(this.state.exportIncludeCage));
    }
    if (this.dom.swExportMannequin) {
      this.dom.swExportMannequin.setAttribute('aria-checked', String(this.state.exportIncludeMannequin));
    }

    const isRigged = this.state.exportIncludeRig;
    const isUgc = this.state.detailLevel === 'ugc';
    if (this.dom.btnExportGlbLabel) {
      this.dom.btnExportGlbLabel.textContent = isRigged
        ? (isUgc ? 'ส่งออก UGC ≤4K Skinned (.GLB)' : 'ส่งออก HD Skinned R15 (.GLB)')
        : (isUgc ? 'ส่งออก UGC ≤4K Static (.GLB)' : 'ส่งออก HD Static (.GLB)');
    }
  }

  setActiveMode(mode = 'garment') {
    const valid = MODE_PANEL_TITLES[mode] ? mode : 'garment';
    this.state.activeMode = valid;

    for (const btn of this.dom.modeButtons) {
      btn.setAttribute('aria-selected', String(btn.dataset.mode === valid));
    }
    for (const pane of this.dom.leftPanes) {
      pane.hidden = pane.dataset.leftPane !== valid;
    }
    for (const pane of this.dom.rightPanes) {
      pane.hidden = pane.dataset.rightPane !== valid;
    }

    const titles = MODE_PANEL_TITLES[valid];
    if (this.dom.leftPanelTitle) this.dom.leftPanelTitle.textContent = titles.left;
    if (this.dom.rightPanelTitle) this.dom.rightPanelTitle.textContent = titles.right;
  }

  setLeftPanelOpen(open) {
    const next = Boolean(open);
    this.state.leftPanelOpen = next;
    if (next && window.innerWidth <= 1080) {
      this.state.rightPanelOpen = false;
      this.dom.shell.classList.add('is-right-collapsed');
      if (this.dom.btnRightPanelToggle) {
        this.dom.btnRightPanelToggle.setAttribute('aria-expanded', 'false');
      }
    }
    this.dom.shell.classList.toggle('is-left-collapsed', !next);
    if (this.dom.btnLeftPanelToggle) {
      this.dom.btnLeftPanelToggle.setAttribute('aria-expanded', String(next));
    }
  }

  setRightPanelOpen(open) {
    const next = Boolean(open);
    this.state.rightPanelOpen = next;
    if (next && window.innerWidth <= 1080) {
      this.state.leftPanelOpen = false;
      this.dom.shell.classList.add('is-left-collapsed');
      if (this.dom.btnLeftPanelToggle) {
        this.dom.btnLeftPanelToggle.setAttribute('aria-expanded', 'false');
      }
    }
    this.dom.shell.classList.toggle('is-right-collapsed', !next);
    if (this.dom.btnRightPanelToggle) {
      this.dom.btnRightPanelToggle.setAttribute('aria-expanded', String(next));
    }
  }

  openExportModal() {
    if (!this.dom.exportModal) return;
    this.state.exportModalOpen = true;
    this.dom.exportModal.hidden = false;
    if (this.viewer) {
      this._updateTelemetry(this.viewer.getMeshStats());
    }
    this._syncExportUI();
    window.requestAnimationFrame(() => {
      this.dom.btnCloseExportModal?.focus();
    });
  }

  closeExportModal() {
    if (!this.dom.exportModal) return;
    this.state.exportModalOpen = false;
    this.dom.exportModal.hidden = true;
  }

  // -------------------------------------------------------------------------
  // Multi-Sticker Actions & Direct 3D Placement
  // -------------------------------------------------------------------------

  _resolveDefaultStickerZone() {
    if (this.state.cameraPreset === 'back') return 'back';
    if (this.state.cameraPreset === 'leftSleeve') return 'leftSleeve';
    if (this.state.cameraPreset === 'rightSleeve') return 'rightSleeve';
    const current = this._getSelectedSticker();
    if (current && current.zone) return current.zone;
    return 'front';
  }

  _computeNextStickerPosition(zone) {
    const base = ZONE_DEFAULT_COORDS[zone] || ZONE_DEFAULT_COORDS.front;
    const sameZoneCount = this.state.stickers.filter((s) => s.zone === zone).length;
    if (sameZoneCount === 0) return { x: base.x, y: base.y };

    const offsets = [
      [0.09, -0.06],
      [-0.09, -0.06],
      [0.09, 0.08],
      [-0.09, 0.08],
      [0.0, 0.12],
    ];
    const [dx, dy] = offsets[(sameZoneCount - 1) % offsets.length];
    return {
      x: Math.max(0.16, Math.min(0.84, Number((base.x + dx).toFixed(2)))),
      y: Math.max(0.16, Math.min(0.84, Number((base.y + dy).toFixed(2)))),
    };
  }

  addPresetSticker(presetItem, overridePlacement = null) {
    if (!presetItem) return null;
    const zone = (overridePlacement && overridePlacement.zone) || this._resolveDefaultStickerZone();
    const pos = overridePlacement
      ? { x: overridePlacement.x, y: overridePlacement.y }
      : this._computeNextStickerPosition(zone);
    const isSleeve = zone === 'leftSleeve' || zone === 'rightSleeve';

    const sticker = {
      id: `stk-${this._stickerIdCounter++}`,
      type: 'preset',
      presetId: presetItem.id,
      label: presetItem.nameTh || presetItem.name,
      zone,
      x: pos.x,
      y: pos.y,
      scale: isSleeve ? 0.30 : 0.24,
      rotation: 0,
      color: normalizeHex(presetItem.defaultColor, '#f8fafc'),
      opacity: 1.0,
    };

    this.state.stickers.push(sticker);
    this.state.selectedStickerId = sticker.id;
    this._syncStickerStudioUI();
    this._scheduleDesignUpdate(true);
    this.showToast(`เพิ่มสติกเกอร์ "${sticker.label}" บน${ZONE_LABELS_TH[zone]}`, 'success');
    return sticker;
  }

  addTextSticker() {
    const zone = this._resolveDefaultStickerZone();
    const pos = this._computeNextStickerPosition(zone);
    const isSleeve = zone === 'leftSleeve' || zone === 'rightSleeve';

    const sticker = {
      id: `stk-${this._stickerIdCounter++}`,
      type: 'text',
      text: 'STUDIO 26',
      fontStyle: 'street',
      label: 'ข้อความ',
      zone,
      x: pos.x,
      y: pos.y,
      scale: isSleeve ? 0.36 : 0.34,
      rotation: 0,
      color: '#f8fafc',
      opacity: 1.0,
    };

    this.state.stickers.push(sticker);
    this.state.selectedStickerId = sticker.id;
    this._syncStickerStudioUI();
    this._scheduleDesignUpdate(true);

    if (this.dom.inputStickerText) {
      this.dom.inputStickerText.focus();
      this.dom.inputStickerText.select();
    }
    this.showToast(`เพิ่มข้อความบน${ZONE_LABELS_TH[zone]}แล้ว`, 'success');
  }

  addImageStickerFile(file) {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      this.showToast('กรุณาเลือกไฟล์รูปภาพ (PNG, JPG หรือ WebP)', 'error');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const zone = this._resolveDefaultStickerZone();
      const pos = this._computeNextStickerPosition(zone);
      const isSleeve = zone === 'leftSleeve' || zone === 'rightSleeve';

      const sticker = {
        id: `stk-${this._stickerIdCounter++}`,
        type: 'image',
        image: img,
        imageUrl: objectUrl,
        label: file.name.replace(/\.[^.]+$/, '') || 'รูปภาพ',
        zone,
        x: pos.x,
        y: pos.y,
        scale: isSleeve ? 0.34 : 0.30,
        rotation: 0,
        color: '#ffffff',
        opacity: 1.0,
      };

      this.state.stickers.push(sticker);
      this.state.selectedStickerId = sticker.id;
      this._syncStickerStudioUI();
      this._scheduleDesignUpdate(true);
      this.showToast(`เพิ่มรูป "${file.name}" บน${ZONE_LABELS_TH[zone]}แล้ว`, 'success');
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      this.showToast('ไม่สามารถอ่านไฟล์รูปภาพนี้ได้', 'error');
    };
    img.src = objectUrl;
  }

  selectSticker(stickerId, focusCamera = false) {
    this.state.selectedStickerId = stickerId;
    const sticker = this._getSelectedSticker();
    this._syncStickerStudioUI();
    if (focusCamera && sticker && this.viewer) {
      this.state.cameraPreset = sticker.zone;
      this.viewer.focusZone(sticker.zone);
      this._syncCameraDockButtons();
    }
  }

  /**
   * Moves a sticker layer in z-order:
   *   delta = +1 -> Bring Forward (higher index in state.stickers, higher in UI list)
   *   delta = -1 -> Send Backward (lower index in state.stickers, lower in UI list)
   */
  moveStickerLayer(stickerId, delta) {
    const idx = this.state.stickers.findIndex((s) => s.id === stickerId);
    if (idx === -1) return;
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= this.state.stickers.length) return;

    const [moved] = this.state.stickers.splice(idx, 1);
    this.state.stickers.splice(nextIdx, 0, moved);
    this._syncStickerStudioUI();
    this._scheduleDesignUpdate(true);
  }

  /**
   * Reorders stickers after HTML5 drag-and-drop in the top-to-bottom UI layer list.
   * position: 'top' (drop above target row -> higher z-order) | 'bottom' (below -> lower z-order)
   */
  reorderStickerByDrop(draggedId, targetId, position = 'top') {
    if (!draggedId || !targetId || draggedId === targetId) return;
    const uiOrder = [...this.state.stickers].reverse();
    const fromUiIdx = uiOrder.findIndex((s) => s.id === draggedId);
    if (fromUiIdx === -1) return;

    const [moved] = uiOrder.splice(fromUiIdx, 1);
    const targetUiIdx = uiOrder.findIndex((s) => s.id === targetId);
    if (targetUiIdx === -1) return;

    const insertUiIdx = position === 'top' ? targetUiIdx : targetUiIdx + 1;
    uiOrder.splice(insertUiIdx, 0, moved);

    this.state.stickers = uiOrder.reverse();
    this._syncStickerStudioUI();
    this._scheduleDesignUpdate(true);
  }

  duplicateSticker(stickerId) {
    const source = this.state.stickers.find((s) => s.id === stickerId);
    if (!source) return;

    const copy = {
      ...source,
      id: `stk-${this._stickerIdCounter++}`,
      x: Math.max(0.08, Math.min(0.92, Number((source.x + 0.06).toFixed(2)))),
      y: Math.max(0.08, Math.min(0.92, Number((source.y + 0.05).toFixed(2)))),
    };

    this.state.stickers.push(copy);
    this.state.selectedStickerId = copy.id;
    this._syncStickerStudioUI();
    this._scheduleDesignUpdate(true);
    this.showToast('ทำซ้ำสติกเกอร์แล้ว', 'info');
  }

  deleteSticker(stickerId) {
    const idx = this.state.stickers.findIndex((s) => s.id === stickerId);
    if (idx === -1) return;

    const [removed] = this.state.stickers.splice(idx, 1);
    if (removed && removed.imageUrl) {
      const stillUsed = this.state.stickers.some((s) => s.imageUrl === removed.imageUrl);
      if (!stillUsed) URL.revokeObjectURL(removed.imageUrl);
    }

    if (this.state.selectedStickerId === stickerId) {
      const fallback = this.state.stickers[this.state.stickers.length - 1] || null;
      this.state.selectedStickerId = fallback ? fallback.id : null;
    }

    this._syncStickerStudioUI();
    this._scheduleDesignUpdate(true);
  }

  clearAllStickers() {
    const urls = new Set();
    for (const s of this.state.stickers) {
      if (s.imageUrl) urls.add(s.imageUrl);
    }
    urls.forEach((u) => URL.revokeObjectURL(u));

    this.state.stickers = [];
    this.state.selectedStickerId = null;
    this._syncStickerStudioUI();
    this._scheduleDesignUpdate(true);
    this.showToast('ล้างสติกเกอร์ทั้งหมดแล้ว', 'info');
  }

  setStickerDragMode(enabled) {
    const next = Boolean(enabled);
    this.state.stickerDragMode = next;

    if (next && !this.state.selectedStickerId && this.state.stickers.length > 0) {
      this.state.selectedStickerId = this.state.stickers[this.state.stickers.length - 1].id;
    }

    if (this.viewer) {
      this.viewer.setStickerDragMode(next);
    }
    this._syncStickerStudioUI();

    if (next) {
      if (this.state.stickers.length === 0) {
        this.showToast('เปิดโหมดลากบน 3D แล้ว คลิกบนตัวเสื้อเพื่อวางสติกเกอร์ได้เลย', 'info');
      } else {
        this.showToast('คลิกลากบนตัวเสื้อเพื่อย้ายสติกเกอร์ · ลากพื้นหลังเพื่อหมุนมุมกล้อง', 'info');
      }
    }
  }

  _handleDirect3DStickerPlacement({ zone, x, y, phase }) {
    if (!zone) return;

    let sticker = this._getSelectedSticker();
    if (!sticker) {
      if (phase !== 'start') return;
      if (this.state.stickers.length > 0) {
        sticker = this.state.stickers[this.state.stickers.length - 1];
        this.state.selectedStickerId = sticker.id;
      } else if (Array.isArray(STICKER_LIBRARY) && STICKER_LIBRARY.length > 0) {
        sticker = this.addPresetSticker(STICKER_LIBRARY[0], { zone, x, y });
        return;
      } else {
        return;
      }
    }

    const prevZone = sticker.zone;
    sticker.zone = zone;
    sticker.x = Number(Math.max(0, Math.min(1, x)).toFixed(3));
    sticker.y = Number(Math.max(0, Math.min(1, y)).toFixed(3));

    this._syncSelectedStickerSliders(sticker);
    if (prevZone !== zone || phase === 'end') {
      this._syncSelectedStickerEditor();
      this._renderStickerLayers();
    }

    this._scheduleDesignUpdate(phase === 'end');
  }

  // -------------------------------------------------------------------------
  // Event Bindings
  // -------------------------------------------------------------------------

  _bindModes() {
    for (const btn of this.dom.modeButtons) {
      btn.addEventListener('click', () => {
        this.setActiveMode(btn.dataset.mode);
      });
    }
  }

  _bindViewportControls() {
    this.dom.btnHoodToggle?.addEventListener('click', () => this.toggleHood());
    this.dom.btnMannequinToggle?.addEventListener('click', () => this.toggleMannequin());
    this.dom.btnAutoRotateToggle?.addEventListener('click', () => this.toggleAutoRotate());
    this.dom.btnWireframeToggle?.addEventListener('click', () => this.toggleWireframe());
    this.dom.btnBonesToggle?.addEventListener('click', () => this.toggleShowBones());
    this.dom.btnExitStickerDrag?.addEventListener('click', () => this.setStickerDragMode(false));

    for (const btn of this.dom.backdropButtons) {
      btn.addEventListener('click', () => {
        this.setBackdrop(btn.dataset.backdropOpt);
      });
    }

    for (const btn of this.dom.detailButtons) {
      btn.addEventListener('click', () => {
        this.setDetailLevel(btn.dataset.detailLevel);
      });
    }

    this.dom.btnLeftPanelToggle?.addEventListener('click', () => {
      this.setLeftPanelOpen(!this.state.leftPanelOpen);
    });

    this.dom.btnRightPanelToggle?.addEventListener('click', () => {
      this.setRightPanelOpen(!this.state.rightPanelOpen);
    });

    this.dom.mobileScrim?.addEventListener('click', () => {
      this.setLeftPanelOpen(false);
      this.setRightPanelOpen(false);
    });
  }

  toggleHood() {
    const hasHood = this._getActiveGarmentDef().hasHood !== false;
    if (!hasHood) return;
    this.state.hoodUp = !this.state.hoodUp;
    this._syncHoodButton();
    if (this.viewer) {
      const stats = this.viewer.setHoodUp(this.state.hoodUp);
      this._updateTelemetry(stats);
    }
  }

  toggleMannequin() {
    this.state.showMannequin = !this.state.showMannequin;
    this._syncViewportToggleButtons();
    if (this.viewer) {
      const stats = this.viewer.setMannequinVisible(this.state.showMannequin);
      this._updateTelemetry(stats);
    }
  }

  toggleAutoRotate() {
    this.state.autoRotate = !this.state.autoRotate;
    this._syncViewportToggleButtons();
    if (this.viewer) {
      this.viewer.setAutoRotate(this.state.autoRotate);
    }
  }

  toggleWireframe() {
    this.state.wireframe = !this.state.wireframe;
    this._syncViewportToggleButtons();
    if (this.viewer) {
      this.viewer.setWireframe(this.state.wireframe);
    }
  }

  toggleShowBones(forceValue) {
    const next = typeof forceValue === 'boolean' ? forceValue : !this.state.showBones;
    this.state.showBones = next;
    this._syncRigUI();
    if (this.viewer) {
      this.viewer.setShowBones(next);
    }
  }

  setBackdrop(mode) {
    if (!mode) return;
    this.state.backdrop = mode;
    this.dom.viewportStage.dataset.backdrop = mode;
    this._syncViewportToggleButtons();
    if (this.viewer) {
      this.viewer.setBackdrop(mode);
    }
  }

  setGarmentType(garmentId) {
    if (!garmentId || garmentId === this.state.garmentType) return;
    this.state.garmentType = garmentId;
    const def = this._getActiveGarmentDef();
    if (def.hasHood === false) {
      this.state.hoodUp = false;
    }

    this._syncGarmentSelection();
    this._syncHoodButton();

    if (this.viewer) {
      const stats = this.viewer.setGarmentType(garmentId, this.state);
      this._updateTelemetry(stats);
      const trisText = formatNumber(stats.hoodieTriangles);
      this.showToast(`เปลี่ยนทรงเป็น ${def.nameTh} (${trisText} Tris)`, 'info');
    }
  }

  setDetailLevel(level) {
    const next = level === 'hd' ? 'hd' : 'ugc';
    if (next === this.state.detailLevel && this.viewer) return;

    this.state.detailLevel = next;
    if (next === 'ugc') {
      this.state.exportMergeSingleMesh = true;
    }

    this._syncViewportToggleButtons();
    this._syncExportUI();

    if (this.viewer) {
      const stats = this.viewer.setDetailLevel(next, this.state);
      this._updateTelemetry(stats);
      const trisText = formatNumber(stats.hoodieTriangles);
      if (next === 'ugc') {
        this.showToast(`สลับเป็นโหมด Roblox UGC (${trisText} Tris · ผ่านเกณฑ์ ≤4K)`, 'success');
      } else {
        this.showToast(`สลับเป็นโหมด Studio HD (${trisText} Tris)`, 'info');
      }
    }
  }

  _bindCameraControls() {
    for (const btn of this.dom.cameraButtons) {
      btn.addEventListener('click', () => {
        this.setCameraPreset(btn.dataset.cam);
      });
    }

    this.dom.btnCameraReset?.addEventListener('click', () => {
      this.setCameraPreset('hero');
      if (this.viewer) this.viewer.resetView();
    });
  }

  _syncCameraDockButtons() {
    for (const btn of this.dom.cameraButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.cam === this.state.cameraPreset));
    }
  }

  setCameraPreset(presetName) {
    this.state.cameraPreset = presetName;
    this._syncCameraDockButtons();
    if (this.viewer) {
      this.viewer.setCameraPreset(presetName);
    }
  }

  _bindStyleControls() {
    for (const key of COLOR_KEYS) {
      const input = this.dom.colorInputs[key];
      if (!input) continue;

      input.addEventListener('input', (event) => {
        const val = normalizeHex(event.target.value, this.state[key]);
        this.state[key] = val;
        this.state.presetId = null;
        if (this.dom.hexLabels[key]) {
          this.dom.hexLabels[key].textContent = val.toUpperCase();
        }
        this._syncGarmentSelection();
    this._syncPresetSelection();
        this._scheduleDesignUpdate(false);
      });
    }

    this.dom.btnSyncColors?.addEventListener('click', () => {
      const base = this.state.bodyColor;
      this.state.sleeveColor = base;
      this.state.pocketColor = base;
      this.state.presetId = null;
      this._syncAllInputsFromState();
      this._scheduleDesignUpdate(true);
      this.showToast('ซิงค์สีแขนเสื้อและกระเป๋าหน้าตามตัวเสื้อแล้ว', 'info');
    });

    this.dom.inputRoughness?.addEventListener('input', (event) => {
      const val = parseFloat(event.target.value);
      if (Number.isNaN(val)) return;
      this.state.fabricRoughness = val;
      if (this.dom.valueRoughness) {
        this.dom.valueRoughness.textContent = val.toFixed(2);
      }
      updateRangeFill(event.target);
      this._scheduleDesignUpdate(false);
    });
  }

  _bindPatternControls() {
    this.dom.colorPatternColor?.addEventListener('input', (event) => {
      const val = normalizeHex(event.target.value, this.state.patternColor);
      this.state.patternColor = val;
      if (this.dom.hexPatternColor) {
        this.dom.hexPatternColor.textContent = val.toUpperCase();
      }
      this._scheduleDesignUpdate(false);
    });

    for (const btn of this.dom.quickPatternColors) {
      btn.addEventListener('click', () => {
        const hex = normalizeHex(btn.dataset.quickPatternColor, '#ffffff');
        this.state.patternColor = hex;
        this._syncPatternUI();
        this._scheduleDesignUpdate(true);
      });
    }

    this.dom.inputPatternOpacity?.addEventListener('input', (event) => {
      const val = parseFloat(event.target.value);
      if (Number.isNaN(val)) return;
      this.state.patternOpacity = val;
      if (this.dom.valuePatternOpacity) {
        this.dom.valuePatternOpacity.textContent = `${Math.round(val * 100)}%`;
      }
      updateRangeFill(event.target);
      this._scheduleDesignUpdate(false);
    });

    this.dom.inputPatternScale?.addEventListener('input', (event) => {
      const val = parseFloat(event.target.value);
      if (Number.isNaN(val)) return;
      this.state.patternScale = val;
      if (this.dom.valuePatternScale) {
        this.dom.valuePatternScale.textContent = `${Math.round(val * 100)}%`;
      }
      updateRangeFill(event.target);
      this._scheduleDesignUpdate(false);
    });
  }

  _bindStickerControls() {
    this.dom.swStickerDragMode?.addEventListener('click', () => {
      this.setStickerDragMode(!this.state.stickerDragMode);
    });

    this.dom.btnAddTextSticker?.addEventListener('click', () => {
      this.addTextSticker();
    });

    this.dom.btnAddImageSticker?.addEventListener('click', () => {
      this.dom.inputStickerImage?.click();
    });

    this.dom.inputStickerImage?.addEventListener('change', (event) => {
      const files = Array.from(event.target.files || []);
      for (const file of files) {
        this.addImageStickerFile(file);
      }
      event.target.value = '';
    });

    this.dom.btnClearAllStickers?.addEventListener('click', () => {
      this.clearAllStickers();
    });

    this.dom.btnStickerCenter?.addEventListener('click', () => {
      const sticker = this._getSelectedSticker();
      if (!sticker) return;
      const base = ZONE_DEFAULT_COORDS[sticker.zone] || ZONE_DEFAULT_COORDS.front;
      sticker.x = base.x;
      sticker.y = base.y;
      sticker.rotation = 0;
      this._syncSelectedStickerSliders(sticker);
      this._scheduleDesignUpdate(true);
    });

    // Zone Pills (moves sticker + smoothly frames camera toward that zone)
    for (const btn of this.dom.stickerZoneButtons) {
      btn.addEventListener('click', () => {
        const sticker = this._getSelectedSticker();
        const zone = btn.dataset.stickerZone;
        if (!sticker || !zone) return;

        const base = ZONE_DEFAULT_COORDS[zone] || ZONE_DEFAULT_COORDS.front;
        sticker.zone = zone;
        sticker.x = base.x;
        sticker.y = base.y;

        this._syncStickerStudioUI();
        this._scheduleDesignUpdate(true);

        if (this.viewer) {
          this.state.cameraPreset = zone;
          this.viewer.focusZone(zone);
          this._syncCameraDockButtons();
        }
      });
    }

    // Text input & font style
    this.dom.inputStickerText?.addEventListener('input', (event) => {
      const sticker = this._getSelectedSticker();
      if (!sticker || sticker.type !== 'text') return;
      sticker.text = event.target.value;
      this._renderStickerLayers();
      if (this.dom.selectedStickerTitle) {
        this.dom.selectedStickerTitle.textContent = `${sticker.text || 'ข้อความ'} · ${ZONE_LABELS_TH[sticker.zone]}`;
      }
      this._scheduleDesignUpdate(false);
    });

    for (const btn of this.dom.stickerFontButtons) {
      btn.addEventListener('click', () => {
        const sticker = this._getSelectedSticker();
        if (!sticker || sticker.type !== 'text') return;
        sticker.fontStyle = btn.dataset.stickerFont;
        this._syncSelectedStickerEditor();
        this._scheduleDesignUpdate(true);
      });
    }

    // Sticker Color
    this.dom.colorStickerColor?.addEventListener('input', (event) => {
      const sticker = this._getSelectedSticker();
      if (!sticker) return;
      const hex = normalizeHex(event.target.value, sticker.color || '#f8fafc');
      sticker.color = hex;
      if (this.dom.hexStickerColor) {
        this.dom.hexStickerColor.textContent = hex.toUpperCase();
      }
      this._renderStickerLayers();
      this._scheduleDesignUpdate(false);
    });

    for (const btn of this.dom.quickStickerColors) {
      btn.addEventListener('click', () => {
        const sticker = this._getSelectedSticker();
        if (!sticker) return;
        const hex = normalizeHex(btn.dataset.quickStickerColor, '#f8fafc');
        sticker.color = hex;
        this._syncStickerStudioUI();
        this._scheduleDesignUpdate(true);
      });
    }

    // Precision sliders (X, Y, Scale, Rotation, Opacity)
    const bindStickerRange = (inputEl, key, immediateOnChange = true) => {
      inputEl?.addEventListener('input', (event) => {
        const sticker = this._getSelectedSticker();
        if (!sticker) return;
        const val = parseFloat(event.target.value);
        if (Number.isNaN(val)) return;
        sticker[key] = val;
        this._syncSelectedStickerSliders(sticker);
        this._scheduleDesignUpdate(false);
      });
      if (immediateOnChange) {
        inputEl?.addEventListener('change', () => {
          this._scheduleDesignUpdate(true);
        });
      }
    };

    bindStickerRange(this.dom.inputStickerX, 'x');
    bindStickerRange(this.dom.inputStickerY, 'y');
    bindStickerRange(this.dom.inputStickerScale, 'scale');
    bindStickerRange(this.dom.inputStickerRotation, 'rotation');
    bindStickerRange(this.dom.inputStickerOpacity, 'opacity');
  }

  _bindGraphicControls() {
    for (const btn of this.dom.quickInkButtons) {
      btn.addEventListener('click', () => {
        const hex = normalizeHex(btn.dataset.quickInk, '#ffffff');
        this.state.graphicColor = hex;
        this.state.presetId = null;
        if (this.dom.colorInputs.graphicColor) {
          this.dom.colorInputs.graphicColor.value = hex;
        }
        if (this.dom.hexLabels.graphicColor) {
          this.dom.hexLabels.graphicColor.textContent = hex.toUpperCase();
        }
        this._syncGarmentSelection();
    this._syncPresetSelection();
        this._scheduleDesignUpdate(true);
      });
    }
  }

  // -------------------------------------------------------------------------
  // Rigging, Manual Bone Editing & Live Pose Tester Controls
  // -------------------------------------------------------------------------

  _bindRigControls() {
    for (const btn of this.dom.rigModeButtons) {
      btn.addEventListener('click', () => {
        this.setRigMode(btn.dataset.rigMode);
      });
    }

    const doAutoReset = () => {
      if (!this.viewer) return;
      this.state.rigSmoothness = 0.55;
      this.state.poseId = 'bind';
      this.state.poseLeftArmDeg = 0;
      this.state.poseRightArmDeg = 0;
      this.state.poseElbowDeg = 0;
      const positions = this.viewer.resetBonesToAuto();
      this.viewer.rebindWeights(this.state.rigSmoothness);
      this._syncRigUI();
      this._syncBoneCoordinateSliders(positions);
      this.showToast('จัดตำแหน่งกระดูก R15 และน้ำหนักผ้าอัตโนมัติแล้ว', 'success');
    };

    this.dom.btnRigResetAuto?.addEventListener('click', doAutoReset);
    this.dom.btnRigResetManual?.addEventListener('click', doAutoReset);

    this.dom.swShowBones?.addEventListener('click', () => {
      this.toggleShowBones();
    });

    this.dom.swShowCage?.addEventListener('click', () => {
      this.state.showCage = !this.state.showCage;
      this._syncRigUI();
      if (this.viewer) this.viewer.setShowCage(this.state.showCage);
    });

    this.dom.swWeightHeatmap?.addEventListener('click', () => {
      this.state.weightHeatmap = !this.state.weightHeatmap;
      this._syncRigUI();
      if (this.viewer) {
        this.viewer.setWeightHeatmap(this.state.weightHeatmap, this.state.selectedBone);
      }
    });

    this.dom.swBoneMirror?.addEventListener('click', () => {
      this.state.boneMirror = !this.state.boneMirror;
      this._syncRigUI();
      if (this.viewer) this.viewer.setBoneMirror(this.state.boneMirror);
    });

    const handleAxisInput = () => {
      if (!this.viewer || !this.state.selectedBone) return;
      const x = parseFloat(this.dom.inputBoneX.value);
      const y = parseFloat(this.dom.inputBoneY.value);
      const z = parseFloat(this.dom.inputBoneZ.value);
      if (Number.isNaN(x) || Number.isNaN(y) || Number.isNaN(z)) return;

      this.dom.valueBoneX.textContent = x.toFixed(3);
      this.dom.valueBoneY.textContent = y.toFixed(3);
      this.dom.valueBoneZ.textContent = z.toFixed(3);
      updateRangeFill(this.dom.inputBoneX);
      updateRangeFill(this.dom.inputBoneY);
      updateRangeFill(this.dom.inputBoneZ);

      this.viewer.setBonePosition(this.state.selectedBone, { x, y, z });
    };

    const handleAxisCommit = () => {
      if (!this.viewer || this.state.rigMode !== 'manual') return;
      this.viewer.rebindWeights(this.state.rigSmoothness);
    };

    [this.dom.inputBoneX, this.dom.inputBoneY, this.dom.inputBoneZ].forEach((input) => {
      input?.addEventListener('input', handleAxisInput);
      input?.addEventListener('change', handleAxisCommit);
    });

    this.dom.inputRigSmoothness?.addEventListener('input', (event) => {
      const val = parseFloat(event.target.value);
      if (Number.isNaN(val)) return;
      this.state.rigSmoothness = val;
      if (this.dom.valueRigSmoothness) {
        this.dom.valueRigSmoothness.textContent = val.toFixed(2);
      }
      updateRangeFill(event.target);
    });

    this.dom.inputRigSmoothness?.addEventListener('change', () => {
      if (!this.viewer || this.state.rigMode === 'static') return;
      this.viewer.rebindWeights(this.state.rigSmoothness);
    });

    this.dom.btnRigRebind?.addEventListener('click', () => {
      if (!this.viewer) return;
      this.viewer.rebindWeights(this.state.rigSmoothness);
      this.showToast(`คำนวณน้ำหนักผิวผ้าใหม่แล้ว (Smoothness ${this.state.rigSmoothness.toFixed(2)})`, 'success');
    });

    const applyManualPoseSliders = () => {
      if (!this.viewer || this.state.rigMode === 'static') return;

      if (this.state.poseId !== 'bind' && this.state.poseId !== null) {
        this.viewer.setPose('bind');
      }
      this.state.poseId = null;
      this._syncPoseSelectionUI();

      const leftRad = this.state.poseLeftArmDeg * DEG_TO_RAD;
      const rightRad = -this.state.poseRightArmDeg * DEG_TO_RAD;
      const elbowRad = -this.state.poseElbowDeg * DEG_TO_RAD;

      this.viewer.setManualBoneRotation('LeftUpperArm', { x: 0, y: 0, z: leftRad });
      this.viewer.setManualBoneRotation('RightUpperArm', { x: 0, y: 0, z: rightRad });
      this.viewer.setManualBoneRotation('LeftLowerArm', { x: elbowRad, y: 0, z: 0 });
      this.viewer.setManualBoneRotation('RightLowerArm', { x: elbowRad, y: 0, z: 0 });
    };

    this.dom.inputPoseLeftArm?.addEventListener('input', (event) => {
      this.state.poseLeftArmDeg = parseInt(event.target.value, 10) || 0;
      this._syncPoseSlidersUI();
      applyManualPoseSliders();
    });

    this.dom.inputPoseRightArm?.addEventListener('input', (event) => {
      this.state.poseRightArmDeg = parseInt(event.target.value, 10) || 0;
      this._syncPoseSlidersUI();
      applyManualPoseSliders();
    });

    this.dom.inputPoseElbow?.addEventListener('input', (event) => {
      this.state.poseElbowDeg = parseInt(event.target.value, 10) || 0;
      this._syncPoseSlidersUI();
      applyManualPoseSliders();
    });

    this.dom.btnPoseReset?.addEventListener('click', () => {
      this.selectPosePreset('bind');
    });
  }

  setRigMode(mode) {
    if (!mode) return;
    this.state.rigMode = mode;

    if (mode === 'static') {
      this.state.exportIncludeRig = false;
      this.state.poseId = 'bind';
      this.state.poseLeftArmDeg = 0;
      this.state.poseRightArmDeg = 0;
      this.state.poseElbowDeg = 0;
    } else {
      this.state.exportIncludeRig = true;
      if (mode === 'manual') {
        this.state.poseId = 'bind';
        this.state.poseLeftArmDeg = 0;
        this.state.poseRightArmDeg = 0;
        this.state.poseElbowDeg = 0;
        if (!this.state.showBones) {
          this.state.showBones = true;
          if (this.viewer) this.viewer.setShowBones(true);
        }
      }
    }

    if (this.viewer) {
      this.viewer.setRigMode(mode);
      this._syncBoneCoordinateSliders();
    }

    this._syncRigUI();
    this._syncExportUI();

    const modeLabels = {
      auto: 'เปิดโหมดจัดกระดูกอัตโนมัติ (Auto R15)',
      manual: 'เปิดโหมดปรับแต่งกระดูกเอง (ลาก Gizmo ในฉาก 3D ได้)',
      static: 'ปิดระบบกระดูก (โหมด Static Mesh)',
    };
    this.showToast(modeLabels[mode] || modeLabels.auto, 'info');
  }

  selectBone(boneName) {
    if (!boneName) return;
    this.state.selectedBone = boneName;
    if (this.viewer) {
      this.viewer.selectBone(boneName);
    }
    this._syncBoneSelectionUI();
    this._syncBoneCoordinateSliders();
  }

  selectPosePreset(poseId) {
    if (this.state.rigMode === 'static') return;
    this.state.poseId = poseId;
    this.state.poseLeftArmDeg = 0;
    this.state.poseRightArmDeg = 0;
    this.state.poseElbowDeg = 0;

    if (this.viewer) {
      this.viewer.setManualBoneRotation('LeftUpperArm', { x: 0, y: 0, z: 0 });
      this.viewer.setManualBoneRotation('RightUpperArm', { x: 0, y: 0, z: 0 });
      this.viewer.setManualBoneRotation('LeftLowerArm', { x: 0, y: 0, z: 0 });
      this.viewer.setManualBoneRotation('RightLowerArm', { x: 0, y: 0, z: 0 });
      this.viewer.setPose(poseId);
    }

    this._syncPoseSelectionUI();
    this._syncPoseSlidersUI();
  }

  // -------------------------------------------------------------------------
  // Export Controls
  // -------------------------------------------------------------------------

  _bindExportControls() {
    this.dom.btnOpenExportModal?.addEventListener('click', () => {
      this.openExportModal();
    });

    this.dom.btnCloseExportModal?.addEventListener('click', () => {
      this.closeExportModal();
    });

    this.dom.exportModal?.addEventListener('click', (event) => {
      if (event.target === this.dom.exportModal) {
        this.closeExportModal();
      }
    });

    this.dom.btnExportSwitchUgc?.addEventListener('click', () => {
      this.setDetailLevel('ugc');
    });

    this.dom.swExportSingleMesh?.addEventListener('click', () => {
      this.state.exportMergeSingleMesh = !this.state.exportMergeSingleMesh;
      this._syncExportUI();
    });

    this.dom.swExportRig?.addEventListener('click', () => {
      this.state.exportIncludeRig = !this.state.exportIncludeRig;
      this._syncExportUI();
    });

    this.dom.swExportCage?.addEventListener('click', () => {
      this.state.exportIncludeCage = !this.state.exportIncludeCage;
      this._syncExportUI();
    });

    this.dom.swExportMannequin?.addEventListener('click', () => {
      this.state.exportIncludeMannequin = !this.state.exportIncludeMannequin;
      this._syncExportUI();
    });

    this.dom.btnExportGlb?.addEventListener('click', async () => {
      if (!this.viewer) return;
      const includeRig = this.state.exportIncludeRig;
      const includeCage = this.state.exportIncludeCage;
      const includeMannequin = this.state.exportIncludeMannequin;
      const mergeSingleMesh = this.state.exportMergeSingleMesh;

      const detailTag = this.state.detailLevel === 'ugc' ? 'ugc4k' : 'hd';
      const modeTag = includeRig ? 'rigged' : 'static';
      const garmentSlug = slugifyFilename(this.state.garmentType || 'hoodie');
      const filename = `roblox-${garmentSlug}-${detailTag}-${modeTag}.glb`;

      this.dom.btnExportGlb.disabled = true;
      try {
        const res = await this.viewer.exportGLB({
          includeRig,
          includeCage,
          includeMannequin,
          mergeSingleMesh,
          filename,
        });
        const kb = Math.max(1, Math.round((res.byteLength || 0) / 1024));
        const kindLabel = includeRig ? `${detailTag.toUpperCase()} Skinned .GLB` : `${detailTag.toUpperCase()} Static .GLB`;
        this.showToast(`ส่งออก ${filename} (${kindLabel} · ${formatNumber(kb)} KB)`, 'success');
      } catch (err) {
        console.error('GLB export error:', err);
        this.showToast('เกิดข้อผิดพลาดในการส่งออกไฟล์ .GLB', 'error');
      } finally {
        this.dom.btnExportGlb.disabled = false;
      }
    });

    this.dom.btnExportObj?.addEventListener('click', () => {
      if (!this.viewer) return;
      const includeMannequin = this.state.exportIncludeMannequin;
      const includeCage = this.state.exportIncludeCage;
      const suffix = includeMannequin ? 'r15-full' : 'only';
      const garmentSlug = slugifyFilename(this.state.garmentType || 'hoodie');
      const filename = `roblox-${garmentSlug}-${suffix}.obj`;

      try {
        const res = this.viewer.exportOBJ({ includeMannequin, includeCage, filename });
        const kb = Math.max(1, Math.round((res.byteLength || 0) / 1024));
        this.showToast(`ส่งออก ${filename} สำเร็จ (${formatNumber(kb)} KB)`, 'success');
      } catch (err) {
        console.error('OBJ export error:', err);
        this.showToast('เกิดข้อผิดพลาดในการส่งออกไฟล์ .OBJ', 'error');
      }
    });

    this.dom.btnExportClassic?.addEventListener('click', () => {
      try {
        const garmentSlug = slugifyFilename(this.state.garmentType || 'hoodie');
        const filename = `roblox-${garmentSlug}-classic-585x559.png`;
        const dataUrl = exportClassicRobloxTemplate({
          ...this.state,
          garmentType: this.state.garmentType,
          download: false,
        });
        if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/')) {
          const link = document.createElement('a');
          link.href = dataUrl;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
        this.showToast(`ดาวน์โหลดเทมเพลต 2D (${filename}) สำเร็จ`, 'success');
      } catch (err) {
        console.error('Classic template export error:', err);
        this.showToast('เกิดข้อผิดพลาดในการสร้างเทมเพลต 2D PNG', 'error');
      }
    });

    this.dom.btnExportSnapshot?.addEventListener('click', () => {
      if (!this.viewer) return;
      const garmentSlug = slugifyFilename(this.state.garmentType || 'hoodie');
      const filename = `roblox-${garmentSlug}-studio.png`;
      try {
        this.viewer.captureSnapshotPNG(filename);
        this.showToast('บันทึกภาพหน้าจอสตูดิโอ 3D (.PNG) สำเร็จ', 'success');
      } catch (err) {
        console.error('Snapshot capture error:', err);
        this.showToast('ไม่สามารถบันทึกภาพหน้าจอได้', 'error');
      }
    });
  }

  _bindKeyboardShortcuts() {
    window.addEventListener('keydown', (event) => {
      const target = event.target;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const key = event.key.toLowerCase();
      if (key === 'escape') {
        if (this.state.exportModalOpen) {
          this.closeExportModal();
          return;
        }
        if (this.state.stickerDragMode) {
          this.setStickerDragMode(false);
          return;
        }
        return;
      }

      if (this.state.exportModalOpen) return;

      if (key === '1') this.setCameraPreset('hero');
      else if (key === '2') this.setCameraPreset('front');
      else if (key === '3') this.setCameraPreset('back');
      else if (key === '4') this.setCameraPreset('side');
      else if (key === '5') this.setCameraPreset('hood');
      else if (key === 'r') {
        this.setCameraPreset('hero');
        if (this.viewer) this.viewer.resetView();
      } else if (key === 'h') this.toggleHood();
      else if (key === 'm') this.toggleMannequin();
      else if (key === 'w') this.toggleWireframe();
      else if (key === 'b') this.toggleShowBones();
      else if (event.code === 'Space') {
        event.preventDefault();
        this.toggleAutoRotate();
      }
    });
  }

  showToast(message, variant = 'info') {
    const container = this.dom.toastContainer;
    if (!container) return;

    while (container.children.length >= 3) {
      container.removeChild(container.firstChild);
    }

    const item = document.createElement('div');
    item.className = `toast-item toast-item--${variant}`;
    item.innerHTML = `${TOAST_ICONS[variant] || TOAST_ICONS.info}<span></span>`;
    item.querySelector('span').textContent = message;
    container.appendChild(item);

    window.requestAnimationFrame(() => {
      item.classList.add('is-visible');
    });

    window.setTimeout(() => {
      item.classList.remove('is-visible');
      window.setTimeout(() => {
        if (item.parentNode === container) {
          container.removeChild(item);
        }
      }, 260);
    }, 2800);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new StudioApp();
  app.boot();
});
