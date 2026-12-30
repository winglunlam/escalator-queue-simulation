import {
  BULKY_EXTRA_GAP_STEPS,
  STAND_GAP_STEPS,
  STEP_DEPTH_M,
  STEPS_PER_SEC,
  THROUGHPUT_WINDOW_SEC,
  TRAIN_CYCLE_SEC,
  TRAIN_LULL_MULTIPLIER,
  TRAIN_SURGE_DURATION_SEC,
  TRAIN_SURGE_MULTIPLIER,
  WALK_GAP_STEPS,
  WALK_STEPS_PER_SEC,
} from '../constants';
import { EscalatorMode, EscalatorState, Passenger } from '../types';

export function getTotalSteps(riseM: number): number {
  // Standard 30° incline: diagonal length = 2 * vertical rise
  return Math.round((riseM * 2) / STEP_DEPTH_M);
}

export function hashFloat(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Computes effective walk willingness % considering vertical fatigue decay.
 * Calibrated roughly to short exits (6m -> ~78%), mid (14m -> ~58%),
 * and deep metro rises like Holborn (24m -> ~36%).
 */
export function computeEffectiveWalkPct(
  baseWalkPct: number,
  riseM: number,
  autoHeightDecay: boolean
): number {
  if (!autoHeightDecay) return baseWalkPct;
  const decayFactor = Math.max(0.26, Math.min(1.18, 1.24 - riseM * 0.036));
  // Blend gently with user slider baseline so slider still feels responsive
  const blended = Math.round(Math.max(10, Math.min(90, baseWalkPct * 0.35 + (62 * decayFactor) * 0.65)));
  return blended;
}

export function getTrainWaveInfo(simTime: number, trainBurst: boolean): { active: boolean; multiplier: number } {
  if (!trainBurst) return { active: false, multiplier: 1.0 };
  const phase = simTime % TRAIN_CYCLE_SEC;
  if (phase < TRAIN_SURGE_DURATION_SEC) {
    return { active: true, multiplier: TRAIN_SURGE_MULTIPLIER };
  }
  return { active: false, multiplier: TRAIN_LULL_MULTIPLIER };
}

export function createEscalatorState(mode: EscalatorMode): EscalatorState {
  return {
    mode,
    queues: [[], []],
    onEscalator: [[], []],
    exiting: [],
    servedCount: 0,
    switchedCount: 0,
    servedTimes: [],
    completedDurations: [],
    walkerDurations: [],
    standerDurations: [],
    cooldown: [0, 0],
  };
}

export function seedInitialRiders(
  simLeft: EscalatorState,
  simRight: EscalatorState,
  riseM: number,
  effectiveWalkPct: number,
  bulkyPct: number,
  nextIdRef: { current: number }
): void {
  const totalSteps = getTotalSteps(riseM);
  const preCount = 12;

  for (let i = 0; i < preCount; i++) {
    const id = nextIdRef.current++;
    const bulky = hashFloat(id + 19.73) < bulkyPct / 100;
    const wantsToWalk = !bulky && hashFloat(id + 7.31) < effectiveWalkPct / 100;
    const posFraction = 0.08 + (i / preCount) * 0.74;
    const basePos = posFraction * totalSteps;
    const jitter = hashFloat(id * 3.17);
    const spawnTime = -(posFraction * (totalSteps / STEPS_PER_SEC));

    const leftLane: 0 | 1 = wantsToWalk ? 0 : 1;
    simLeft.onEscalator[leftLane].push({
      id,
      wantsToWalk,
      walking: wantsToWalk,
      bulky,
      switchedToWalkLane: false,
      lane: leftLane,
      stepPos: basePos,
      spawnTime,
      boardTime: spawnTime,
      jitter,
    });

    const rightLane: 0 | 1 = (i % 2) as 0 | 1;
    simRight.onEscalator[rightLane].push({
      id,
      wantsToWalk,
      walking: false,
      bulky,
      switchedToWalkLane: false,
      lane: rightLane,
      stepPos: basePos,
      spawnTime,
      boardTime: spawnTime,
      jitter,
    });
  }

  [simLeft, simRight].forEach((sim) => {
    sim.onEscalator[0].sort((a, b) => b.stepPos - a.stepPos);
    sim.onEscalator[1].sort((a, b) => b.stepPos - a.stepPos);
  });
}

export function spawnFairPassengerPair(
  simLeft: EscalatorState,
  simRight: EscalatorState,
  simTime: number,
  effectiveWalkPct: number,
  bulkyPct: number,
  impatienceThreshold: number,
  nextIdRef: { current: number }
): void {
  const id = nextIdRef.current++;
  const bulky = hashFloat(id + 19.73) < bulkyPct / 100;
  const wantsToWalk = !bulky && hashFloat(id + 7.31) < effectiveWalkPct / 100;
  const jitter = hashFloat(id * 3.17);

  // Left simulator: 左行右企 with optional impatience lane-switching
  let leftLane: 0 | 1 = wantsToWalk ? 0 : 1;
  let switchedToWalkLane = false;

  if (
    !wantsToWalk &&
    impatienceThreshold > 0 &&
    simLeft.queues[1].length - simLeft.queues[0].length >= impatienceThreshold
  ) {
    // Impatient stander jumps into the walk lane and stands there!
    leftLane = 0;
    switchedToWalkLane = true;
    simLeft.switchedCount += 1;
  }

  const leftPax: Passenger = {
    id,
    wantsToWalk,
    walking: wantsToWalk && leftLane === 0 && !switchedToWalkLane,
    bulky,
    switchedToWalkLane,
    lane: leftLane,
    stepPos: 0,
    spawnTime: simTime,
    boardTime: null,
    jitter,
  };
  simLeft.queues[leftLane].push(leftPax);

  // Right simulator: 左右企穩 (auto load-balanced across both lanes)
  let rightLane: 0 | 1 = 0;
  if (simRight.queues[1].length < simRight.queues[0].length) {
    rightLane = 1;
  } else if (simRight.queues[1].length === simRight.queues[0].length) {
    rightLane = (id % 2) as 0 | 1;
  }
  const rightPax: Passenger = {
    id,
    wantsToWalk,
    walking: false,
    bulky,
    switchedToWalkLane: false,
    lane: rightLane,
    stepPos: 0,
    spawnTime: simTime,
    boardTime: null,
    jitter,
  };
  simRight.queues[rightLane].push(rightPax);
}

function getPassengerGap(p: Passenger): number {
  const base = p.walking ? WALK_GAP_STEPS : STAND_GAP_STEPS;
  return base + (p.bulky ? BULKY_EXTRA_GAP_STEPS : 0);
}

export function stepEscalator(
  sim: EscalatorState,
  dt: number,
  simTime: number,
  totalSteps: number
): void {
  for (let lane = 0; lane < 2; lane++) {
    const riders = sim.onEscalator[lane];

    // Move riders front-to-back respecting individual speed & headway spacing.
    // A standing passenger who jumped into the walk lane will naturally block walkers behind!
    for (let i = 0; i < riders.length; i++) {
      const p = riders[i];
      const ownSpeed = p.walking ? WALK_STEPS_PER_SEC : STEPS_PER_SEC;
      let nextPos = p.stepPos + ownSpeed * dt;
      if (i > 0) {
        const ahead = riders[i - 1];
        const minGap = Math.max(getPassengerGap(p), getPassengerGap(ahead));
        const maxAllowed = ahead.stepPos - minGap;
        if (nextPos > maxAllowed) {
          nextPos = maxAllowed;
        }
      }
      p.stepPos = nextPos;
    }

    // Complete riders reaching top exit
    while (riders.length > 0 && riders[0].stepPos >= totalSteps) {
      const done = riders.shift()!;
      sim.servedCount += 1;
      sim.servedTimes.push(simTime);
      const duration = Math.max(1, simTime - done.spawnTime);
      sim.completedDurations.push(duration);
      if (sim.completedDurations.length > 100) sim.completedDurations.shift();

      if (done.walking) {
        sim.walkerDurations.push(duration);
        if (sim.walkerDurations.length > 60) sim.walkerDurations.shift();
      } else {
        sim.standerDurations.push(duration);
        if (sim.standerDurations.length > 60) sim.standerDurations.shift();
      }

      sim.exiting.push({
        xOffset: lane === 0 ? -0.55 : 0.55,
        yProgress: 0,
        driftX: (done.jitter - 0.5) * 1.4,
        wantsToWalk: done.wantsToWalk,
        bulky: done.bulky,
        switchedToWalkLane: done.switchedToWalkLane,
      });
    }

    // Board waiting passengers from entrance queue
    sim.cooldown[lane] = Math.max(0, sim.cooldown[lane] - dt);
    const queue = sim.queues[lane];
    if (queue.length > 0 && sim.cooldown[lane] <= 0) {
      const nextPax = queue[0];
      const lastRider = riders.length > 0 ? riders[riders.length - 1] : null;
      const neededGap = lastRider
        ? Math.max(getPassengerGap(nextPax), getPassengerGap(lastRider))
        : 0;
      const canBoard = !lastRider || lastRider.stepPos >= neededGap;
      if (canBoard) {
        const boarding = queue.shift()!;
        boarding.stepPos = 0;
        boarding.boardTime = simTime;
        riders.push(boarding);
        const speed = boarding.walking ? WALK_STEPS_PER_SEC : STEPS_PER_SEC;
        sim.cooldown[lane] = getPassengerGap(boarding) / speed;
      }
    }
  }

  // Exit dispersal animations
  for (let i = sim.exiting.length - 1; i >= 0; i--) {
    sim.exiting[i].yProgress += dt * 1.45;
    if (sim.exiting[i].yProgress >= 1) {
      sim.exiting.splice(i, 1);
    }
  }

  // Prune rolling throughput window
  const cutoff = simTime - THROUGHPUT_WINDOW_SEC;
  while (sim.servedTimes.length > 0 && sim.servedTimes[0] < cutoff) {
    sim.servedTimes.shift();
  }
}

export function getRollingThroughput(sim: EscalatorState, simTime: number): number {
  if (simTime < 1.5) return 0;
  const windowUsed = Math.min(THROUGHPUT_WINDOW_SEC, Math.max(2, simTime));
  return Math.round((sim.servedTimes.length / windowUsed) * 60);
}

export function getAverage(arr: number[]): number | null {
  if (arr.length === 0) return null;
  const sum = arr.reduce((acc, v) => acc + v, 0);
  return sum / arr.length;
}

export function getPercentile(arr: number[], p: number): number | null {
  if (arr.length < 4) return null;
  const sorted = [...arr].sort((a, b) => a - b);
  const idx = Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length));
  return sorted[idx];
}
