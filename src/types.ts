export type EscalatorMode = 'walkStand' | 'standBoth';

export type PresetKey = 'admiralty' | 'deepSurge' | 'tipping' | 'offpeak';

export type ChartMetric = 'throughput' | 'queue' | 'avgTime';

export interface PresetConfig {
  key: PresetKey;
  label: string;
  shortName: string;
  arrivalRate: number;
  riseM: number;
  walkPct: number;
  trainBurst: boolean;
  impatienceThreshold: number; // 0 = disabled
  autoHeightDecay: boolean;
  bulkyPct: number;
}

export interface Passenger {
  id: number;
  wantsToWalk: boolean;
  walking: boolean;
  bulky: boolean;
  switchedToWalkLane: boolean;
  lane: 0 | 1;
  stepPos: number;
  spawnTime: number;
  boardTime: number | null;
  jitter: number;
}

export interface ExitingParticle {
  xOffset: number;
  yProgress: number;
  driftX: number;
  wantsToWalk: boolean;
  bulky: boolean;
  switchedToWalkLane: boolean;
}

export interface EscalatorState {
  mode: EscalatorMode;
  queues: [Passenger[], Passenger[]];
  onEscalator: [Passenger[], Passenger[]];
  exiting: ExitingParticle[];
  servedCount: number;
  switchedCount: number;
  servedTimes: number[];
  completedDurations: number[];
  walkerDurations: number[];
  standerDurations: number[];
  cooldown: [number, number];
}

export interface ChartPoint {
  time: string;
  leftThroughput: number;
  rightThroughput: number;
  leftQueue: number;
  rightQueue: number;
  leftAvgTime: number | null;
  rightAvgTime: number | null;
}

export interface SimMetricsSnapshot {
  simTime: number;
  leftThroughput: number;
  rightThroughput: number;
  leftQueueTotal: number;
  rightQueueTotal: number;
  leftQueueWalk: number;
  leftQueueStand: number;
  rightQueueL: number;
  rightQueueR: number;
  leftAvgTime: number | null;
  rightAvgTime: number | null;
  leftP90: number | null;
  rightP90: number | null;
  walkerAvgTimeLeft: number | null;
  standerAvgTimeLeft: number | null;
  leftServed: number;
  rightServed: number;
  switchedCount: number;
  effectiveWalkPct: number;
  trainWaveActive: boolean;
}
