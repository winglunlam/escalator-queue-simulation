import { PresetConfig } from './types';

// Grounded metro escalator parameters (TfL Holborn Pilot benchmark)
export const ESCALATOR_SPEED_MPS = 0.75; // 0.75 m/s
export const STEP_DEPTH_M = 0.4;         // 0.40 m per step
export const STEPS_PER_SEC = ESCALATOR_SPEED_MPS / STEP_DEPTH_M; // 1.875 steps/s (112.5 steps/min)
export const WALK_EXTRA_SPEED_MPS = 0.5; // +0.50 m/s walking speed bonus
export const WALK_STEPS_PER_SEC = (ESCALATOR_SPEED_MPS + WALK_EXTRA_SPEED_MPS) / STEP_DEPTH_M; // 3.125 steps/s

export const STAND_GAP_STEPS = 2.0; // 1 clear step between standers (~56.25 pax/min/lane)
export const WALK_GAP_STEPS = 3.0;  // 2 clear steps between walkers (~62.5 pax/min max)
export const BULKY_EXTRA_GAP_STEPS = 1.5; // Extra room for suitcase / stroller

export const THROUGHPUT_WINDOW_SEC = 15;
export const MAX_HISTORY_POINTS = 90;

// Train arrival burst cycle (compressed for interactive demo)
export const TRAIN_CYCLE_SEC = 45;
export const TRAIN_SURGE_DURATION_SEC = 14;
export const TRAIN_SURGE_MULTIPLIER = 2.4;
// Chosen so average over full 45s cycle remains ~1.0x:
// (14 * 2.4 + 31 * 0.3677) / 45 ≈ 1.00
export const TRAIN_LULL_MULTIPLIER = 0.368;

export const PRESETS: PresetConfig[] = [
  {
    key: 'admiralty',
    label: '金鐘放工繁忙 (長梯・爆人)',
    shortName: '金鐘放工繁忙',
    arrivalRate: 120,
    riseM: 24,
    walkPct: 35,
    trainBurst: true,
    impatienceThreshold: 8,
    autoHeightDecay: true,
    bulkyPct: 5,
  },
  {
    key: 'deepSurge',
    label: '深站大塞車 (超長・低行梯率)',
    shortName: '深站大塞車',
    arrivalRate: 145,
    riseM: 28,
    walkPct: 25,
    trainBurst: true,
    impatienceThreshold: 6,
    autoHeightDecay: true,
    bulkyPct: 8,
  },
  {
    key: 'tipping',
    label: '臨界點對決 (中梯・一半人行)',
    shortName: '臨界點對決',
    arrivalRate: 78,
    riseM: 14,
    walkPct: 50,
    trainBurst: false,
    impatienceThreshold: 0,
    autoHeightDecay: false,
    bulkyPct: 0,
  },
  {
    key: 'offpeak',
    label: '屋邨短出口非繁忙 (短梯・高行梯率)',
    shortName: '屋邨短出口非繁忙',
    arrivalRate: 45,
    riseM: 8,
    walkPct: 70,
    trainBurst: false,
    impatienceThreshold: 0,
    autoHeightDecay: true,
    bulkyPct: 3,
  },
];
