import { useCallback, useEffect, useRef, useState } from 'react';
import { MAX_HISTORY_POINTS, STEPS_PER_SEC } from '../constants';
import {
  computeEffectiveWalkPct,
  createEscalatorState,
  getAverage,
  getPercentile,
  getRollingThroughput,
  getTotalSteps,
  getTrainWaveInfo,
  seedInitialRiders,
  spawnFairPassengerPair,
  stepEscalator,
} from '../simulation/engine';
import { ChartPoint, EscalatorState, SimMetricsSnapshot } from '../types';

export interface SimRefs {
  left: React.MutableRefObject<EscalatorState>;
  right: React.MutableRefObject<EscalatorState>;
  simTime: React.MutableRefObject<number>;
  stepOffset: React.MutableRefObject<number>;
}

interface UseEscalatorSimParams {
  running: boolean;
  speed: number;
  arrivalRate: number;
  riseM: number;
  walkPct: number;
  trainBurst: boolean;
  impatienceThreshold: number;
  autoHeightDecay: boolean;
  bulkyPct: number;
}

function formatClock(secFloat: number): string {
  const sec = Math.floor(secFloat);
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function useEscalatorSim(params: UseEscalatorSimParams) {
  const leftRef = useRef<EscalatorState>(createEscalatorState('walkStand'));
  const rightRef = useRef<EscalatorState>(createEscalatorState('standBoth'));
  const simTimeRef = useRef(0);
  const stepOffsetRef = useRef(0);
  const spawnAccRef = useRef(0);
  const nextIdRef = useRef(1);
  const lastSampleSecRef = useRef(0);
  const lastMetricsPushRef = useRef(0);

  const paramsRef = useRef(params);
  paramsRef.current = params;

  const [history, setHistory] = useState<ChartPoint[]>([]);
  const [metrics, setMetrics] = useState<SimMetricsSnapshot>({
    simTime: 0,
    leftThroughput: 0,
    rightThroughput: 0,
    leftQueueTotal: 0,
    rightQueueTotal: 0,
    leftQueueWalk: 0,
    leftQueueStand: 0,
    rightQueueL: 0,
    rightQueueR: 0,
    leftAvgTime: null,
    rightAvgTime: null,
    leftP90: null,
    rightP90: null,
    walkerAvgTimeLeft: null,
    standerAvgTimeLeft: null,
    leftServed: 0,
    rightServed: 0,
    switchedCount: 0,
    effectiveWalkPct: computeEffectiveWalkPct(params.walkPct, params.riseM, params.autoHeightDecay),
    trainWaveActive: false,
  });

  const buildSnapshot = useCallback((): SimMetricsSnapshot => {
    const l = leftRef.current;
    const r = rightRef.current;
    const t = simTimeRef.current;
    const p = paramsRef.current;
    const effectiveWalkPct = computeEffectiveWalkPct(p.walkPct, p.riseM, p.autoHeightDecay);
    const wave = getTrainWaveInfo(t, p.trainBurst);

    return {
      simTime: t,
      leftThroughput: getRollingThroughput(l, t),
      rightThroughput: getRollingThroughput(r, t),
      leftQueueTotal: l.queues[0].length + l.queues[1].length,
      rightQueueTotal: r.queues[0].length + r.queues[1].length,
      leftQueueWalk: l.queues[0].length,
      leftQueueStand: l.queues[1].length,
      rightQueueL: r.queues[0].length,
      rightQueueR: r.queues[1].length,
      leftAvgTime: getAverage(l.completedDurations),
      rightAvgTime: getAverage(r.completedDurations),
      leftP90: getPercentile(l.completedDurations, 90),
      rightP90: getPercentile(r.completedDurations, 90),
      walkerAvgTimeLeft: getAverage(l.walkerDurations),
      standerAvgTimeLeft: getAverage(l.standerDurations),
      leftServed: l.servedCount,
      rightServed: r.servedCount,
      switchedCount: l.switchedCount,
      effectiveWalkPct,
      trainWaveActive: wave.active,
    };
  }, []);

  const reset = useCallback(
    (overrides?: Partial<Pick<UseEscalatorSimParams, 'riseM' | 'walkPct' | 'autoHeightDecay' | 'bulkyPct'>>) => {
      const p = paramsRef.current;
      const rM = overrides?.riseM ?? p.riseM;
      const wP = overrides?.walkPct ?? p.walkPct;
      const decay = overrides?.autoHeightDecay ?? p.autoHeightDecay;
      const bPct = overrides?.bulkyPct ?? p.bulkyPct;
      const effWalk = computeEffectiveWalkPct(wP, rM, decay);

      simTimeRef.current = 0;
      stepOffsetRef.current = 0;
      spawnAccRef.current = 0;
      nextIdRef.current = 1;
      lastSampleSecRef.current = 0;
      lastMetricsPushRef.current = 0;

      leftRef.current = createEscalatorState('walkStand');
      rightRef.current = createEscalatorState('standBoth');
      seedInitialRiders(leftRef.current, rightRef.current, rM, effWalk, bPct, nextIdRef);

      setHistory([]);
      setMetrics(buildSnapshot());
    },
    [buildSnapshot]
  );

  // Initial seed on mount
  useEffect(() => {
    const p = paramsRef.current;
    const effWalk = computeEffectiveWalkPct(p.walkPct, p.riseM, p.autoHeightDecay);
    seedInitialRiders(leftRef.current, rightRef.current, p.riseM, effWalk, p.bulkyPct, nextIdRef);
    setMetrics(buildSnapshot());
  }, [buildSnapshot]);

  // Core simulation loop (decoupled from React renders)
  useEffect(() => {
    let rafId = 0;
    let lastFrame = performance.now();

    const loop = (now: number) => {
      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
      lastFrame = now;

      const p = paramsRef.current;
      if (p.running) {
        const dt = rawDt * p.speed;
        const totalSteps = getTotalSteps(p.riseM);
        simTimeRef.current += dt;
        stepOffsetRef.current += STEPS_PER_SEC * dt;

        const effWalk = computeEffectiveWalkPct(p.walkPct, p.riseM, p.autoHeightDecay);
        const wave = getTrainWaveInfo(simTimeRef.current, p.trainBurst);
        const instantaneousRate = (p.arrivalRate * wave.multiplier) / 60;

        spawnAccRef.current += dt * instantaneousRate;
        while (spawnAccRef.current >= 1) {
          spawnAccRef.current -= 1;
          spawnFairPassengerPair(
            leftRef.current,
            rightRef.current,
            simTimeRef.current,
            effWalk,
            p.bulkyPct,
            p.impatienceThreshold,
            nextIdRef
          );
        }

        stepEscalator(leftRef.current, dt, simTimeRef.current, totalSteps);
        stepEscalator(rightRef.current, dt, simTimeRef.current, totalSteps);

        // Chart snapshot every 1 simulated second
        if (simTimeRef.current - lastSampleSecRef.current >= 1) {
          lastSampleSecRef.current = simTimeRef.current;
          const snap = buildSnapshot();
          const point: ChartPoint = {
            time: formatClock(snap.simTime),
            leftThroughput: snap.leftThroughput,
            rightThroughput: snap.rightThroughput,
            leftQueue: snap.leftQueueTotal,
            rightQueue: snap.rightQueueTotal,
            leftAvgTime: snap.leftAvgTime !== null ? Number(snap.leftAvgTime.toFixed(1)) : null,
            rightAvgTime: snap.rightAvgTime !== null ? Number(snap.rightAvgTime.toFixed(1)) : null,
          };
          setHistory((prev) => {
            const next = [...prev, point];
            return next.length > MAX_HISTORY_POINTS ? next.slice(next.length - MAX_HISTORY_POINTS) : next;
          });
        }

        // Throttled KPI updates (~5Hz)
        if (now - lastMetricsPushRef.current >= 180) {
          lastMetricsPushRef.current = now;
          setMetrics(buildSnapshot());
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [buildSnapshot]);

  const refs: SimRefs = {
    left: leftRef,
    right: rightRef,
    simTime: simTimeRef,
    stepOffset: stepOffsetRef,
  };

  return { refs, metrics, history, reset };
}
