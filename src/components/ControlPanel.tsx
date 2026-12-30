import { AnimatePresence, motion } from 'framer-motion';
import { Luggage, SlidersHorizontal, TrainFront, TrendingDown, UsersRound } from 'lucide-react';
import { STEPS_PER_SEC } from '../constants';
import { Translations } from '../i18n';
import { getTotalSteps } from '../simulation/engine';
import { SimMetricsSnapshot } from '../types';
import { InfoTooltip } from './InfoTooltip';

interface ControlPanelProps {
  t: Translations;
  arrivalRate: number;
  riseM: number;
  walkPct: number;
  trainBurst: boolean;
  impatienceThreshold: number;
  autoHeightDecay: boolean;
  bulkyPct: number;
  scenarioTag: string;
  metrics: SimMetricsSnapshot;
  onChangeArrival: (v: number) => void;
  onChangeRise: (v: number) => void;
  onChangeWalk: (v: number) => void;
  onToggleTrainBurst: () => void;
  onChangeImpatience: (v: number) => void;
  onToggleAutoHeightDecay: () => void;
  onChangeBulky: (v: number) => void;
}

export function ControlPanel({
  t,
  arrivalRate,
  riseM,
  walkPct,
  trainBurst,
  impatienceThreshold,
  autoHeightDecay,
  bulkyPct,
  scenarioTag,
  metrics,
  onChangeArrival,
  onChangeRise,
  onChangeWalk,
  onToggleTrainBurst,
  onChangeImpatience,
  onToggleAutoHeightDecay,
  onChangeBulky,
}: ControlPanelProps) {
  const steps = getTotalSteps(riseM);
  const rideSec = Math.round(steps / STEPS_PER_SEC);

  const { leftAvgTime, rightAvgTime, leftQueueTotal, rightQueueTotal, leftThroughput, rightThroughput, simTime } = metrics;
  const warmingUp = leftAvgTime === null || rightAvgTime === null || simTime < 8;

  let verdictKey = 'warmup';
  let boxClass = 'border-slate-700/70 bg-slate-800/40';
  let labelClass = 'text-slate-400';
  let pillClass = 'bg-slate-700/60 text-slate-300';
  let pillText = t.verdictWarmupPill;
  let title = t.verdictWarmupTitle;
  let desc = t.verdictWarmupDesc;

  if (!warmingUp && leftAvgTime !== null && rightAvgTime !== null) {
    const timeDiff = leftAvgTime - rightAvgTime;
    const queueDiff = leftQueueTotal - rightQueueTotal;

    if (timeDiff > 1.5 || (queueDiff >= 3 && rightThroughput >= leftThroughput)) {
      verdictKey = 'standBoth';
      boxClass = 'border-emerald-500/35 bg-emerald-500/10';
      labelClass = 'text-emerald-300';
      pillClass = 'bg-emerald-500/20 text-emerald-200';
      pillText = timeDiff > 0 ? t.verdictStandFaster(timeDiff.toFixed(1)) : t.verdictStandShorter(queueDiff);
      title = t.verdictStandTitle;
      desc = t.verdictStandDesc(Math.max(0, queueDiff), Math.max(0, timeDiff).toFixed(1));
    } else if (timeDiff < -1.5 && queueDiff <= 1) {
      verdictKey = 'walkStand';
      boxClass = 'border-amber-500/35 bg-amber-500/10';
      labelClass = 'text-amber-300';
      pillClass = 'bg-amber-500/20 text-amber-200';
      pillText = t.verdictWalkFaster(Math.abs(timeDiff).toFixed(1));
      title = t.verdictWalkTitle;
      desc = t.verdictWalkDesc;
    } else {
      verdictKey = 'tie';
      boxClass = 'border-sky-500/35 bg-sky-500/10';
      labelClass = 'text-sky-300';
      pillClass = 'bg-sky-500/20 text-sky-200';
      pillText = t.verdictTiePill(Math.abs(timeDiff).toFixed(1));
      title = t.verdictTieTitle;
      desc = t.verdictTieDesc;
    }
  }

  return (
    <motion.aside
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="xl:col-span-4 glass rounded-2xl p-5 flex flex-col justify-between gap-4 relative z-20"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <h2 className="text-sm font-bold text-white tracking-wide uppercase">{t.paramsTitle}</h2>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 font-medium">
            {scenarioTag}
          </span>
        </div>

        {/* Core Sliders */}
        <div className="space-y-3.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="sliderArrival" className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                <span>{t.arrivalLabel}</span>
                <InfoTooltip align="left" title={t.arrivalTipTitle} text={t.arrivalTipText} />
              </label>
              <span className="font-mono font-bold text-sky-300 tabular-nums">
                {arrivalRate} {t.arrivalUnit}
              </span>
            </div>
            <input
              id="sliderArrival"
              type="range"
              min={20}
              max={160}
              step={5}
              value={arrivalRate}
              onChange={(e) => onChangeArrival(Number(e.target.value))}
              style={{ ['--thumb-color' as string]: '#38bdf8' }}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="sliderRise" className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                <span>{t.riseLabel}</span>
                <InfoTooltip align="left" title={t.riseTipTitle} text={t.riseTipText} />
              </label>
              <span className="font-mono font-bold text-violet-300 tabular-nums">
                {riseM} {t.riseUnit}
              </span>
            </div>
            <input
              id="sliderRise"
              type="range"
              min={6}
              max={30}
              step={2}
              value={riseM}
              onChange={(e) => onChangeRise(Number(e.target.value))}
              style={{ ['--thumb-color' as string]: '#a78bfa' }}
            />
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>{t.riseMin}</span>
              <span className="text-slate-400">{t.riseMeta(steps, rideSec)}</span>
              <span>{t.riseMax}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="sliderWalk" className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                <span>{t.walkLabel}</span>
                <InfoTooltip align="left" title={t.walkTipTitle} text={t.walkTipText} />
              </label>
              <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums">
                <span className="font-bold text-amber-300">{walkPct}%</span>
                {autoHeightDecay && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-200 border border-amber-500/30">
                    {t.walkEffective(metrics.effectiveWalkPct)}
                  </span>
                )}
              </div>
            </div>
            <input
              id="sliderWalk"
              type="range"
              min={10}
              max={90}
              step={5}
              value={walkPct}
              onChange={(e) => onChangeWalk(Number(e.target.value))}
              style={{ ['--thumb-color' as string]: '#f59e0b' }}
            />
          </div>
        </div>

        {/* Realistic Factors */}
        <div className="pt-3 border-t border-slate-800/90 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.realisticTitle}
            </span>
            <AnimatePresence>
              {trainBurst && metrics.trainWaveActive && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
                  {t.trainSurgeBadge}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={onToggleTrainBurst}
                className={`w-full flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  trainBurst
                    ? 'bg-rose-500/15 border-rose-500/45 text-rose-200'
                    : 'bg-slate-900/60 border-slate-700/70 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <TrainFront className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.trainBurstLabel}</span>
                </span>
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    trainBurst ? 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]' : 'bg-slate-600'
                  }`}
                />
              </button>
              <span className="absolute -top-1.5 -right-1.5 bg-[#0f172a] rounded-full">
                <InfoTooltip align="left" title={t.trainBurstTipTitle} text={t.trainBurstTipText} />
              </span>
            </div>

            <div className="relative flex items-center">
              <button
                type="button"
                onClick={onToggleAutoHeightDecay}
                className={`w-full flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  autoHeightDecay
                    ? 'bg-amber-500/15 border-amber-500/45 text-amber-200'
                    : 'bg-slate-900/60 border-slate-700/70 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <TrendingDown className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.heightDecayLabel}</span>
                </span>
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    autoHeightDecay ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]' : 'bg-slate-600'
                  }`}
                />
              </button>
              <span className="absolute -top-1.5 -right-1.5 bg-[#0f172a] rounded-full">
                <InfoTooltip align="right" title={t.heightDecayTipTitle} text={t.heightDecayTipText} />
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="sliderImpatience" className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                <UsersRound className="w-3.5 h-3.5 text-rose-400" />
                <span>{t.impatienceLabel}</span>
                <InfoTooltip align="left" title={t.impatienceTipTitle} text={t.impatienceTipText} />
              </label>
              <span className="font-mono font-bold text-rose-300 tabular-nums">
                {impatienceThreshold === 0 ? t.impatienceOff : t.impatienceVal(impatienceThreshold)}
              </span>
            </div>
            <input
              id="sliderImpatience"
              type="range"
              min={0}
              max={20}
              step={2}
              value={impatienceThreshold}
              onChange={(e) => onChangeImpatience(Number(e.target.value))}
              style={{ ['--thumb-color' as string]: '#fb7185' }}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="sliderBulky" className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                <Luggage className="w-3.5 h-3.5 text-indigo-400" />
                <span>{t.bulkyLabel}</span>
                <InfoTooltip align="left" title={t.bulkyTipTitle} text={t.bulkyTipText} />
              </label>
              <span className="font-mono font-bold text-indigo-300 tabular-nums">{bulkyPct}%</span>
            </div>
            <input
              id="sliderBulky"
              type="range"
              min={0}
              max={20}
              step={1}
              value={bulkyPct}
              onChange={(e) => onChangeBulky(Number(e.target.value))}
              style={{ ['--thumb-color' as string]: '#818cf8' }}
            />
          </div>
        </div>
      </div>

      {/* Verdict Card */}
      <div className={`rounded-xl p-3.5 border transition-colors duration-300 ${boxClass}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${verdictKey}-${pillText}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="space-y-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-[11px] font-bold uppercase tracking-wider ${labelClass}`}>
                {t.verdictLeading}
              </span>
              <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${pillClass}`}>
                {pillText}
              </span>
            </div>
            <p className="text-base font-bold text-white">{title}</p>
            <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
