import { motion } from 'framer-motion';
import { Translations } from '../i18n';
import { EscalatorState } from '../types';
import { EscalatorCanvas } from './EscalatorCanvas';

interface EscalatorPanelProps {
  t: Translations;
  title: string;
  badge: string;
  subtitle: string;
  accent: 'amber' | 'emerald';
  throughput: number;
  queueTotal: number;
  queueSubLabel: string;
  avgTime: number | null;
  served: number;
  capacityNote: string;
  simRef: React.MutableRefObject<EscalatorState>;
  simTimeRef: React.MutableRefObject<number>;
  stepOffsetRef: React.MutableRefObject<number>;
  riseM: number;
  delay?: number;
}

export function EscalatorPanel({
  t,
  title,
  badge,
  subtitle,
  accent,
  throughput,
  queueTotal,
  queueSubLabel,
  avgTime,
  served,
  capacityNote,
  simRef,
  simTimeRef,
  stepOffsetRef,
  riseM,
  delay = 0.12,
}: EscalatorPanelProps) {
  const isAmber = accent === 'amber';
  const topBorder = isAmber ? 'border-t-amber-500/80' : 'border-t-emerald-500/80';
  const badgeClass = isAmber
    ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
    : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
  const throughputClass = isAmber ? 'text-amber-300' : 'text-emerald-300';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className={`glass rounded-2xl p-4 flex flex-col gap-3 border-t-2 ${topBorder}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-base font-bold text-white">{title}</h2>
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${badgeClass}`}>
              {badge}
            </span>
          </div>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[11px] text-slate-400">{t.throughputLabel}</div>
          <div className={`text-xl font-extrabold font-mono tabular-nums ${throughputClass}`}>
            {throughput}
            <span className="text-xs font-medium text-slate-400 ml-1">{t.throughputUnit}</span>
          </div>
        </div>
      </div>

      <div className="relative w-full h-[360px] sm:h-[400px] rounded-xl overflow-hidden bg-slate-950 border border-slate-800/80">
        <EscalatorCanvas
          t={t}
          simRef={simRef}
          simTimeRef={simTimeRef}
          stepOffsetRef={stepOffsetRef}
          riseM={riseM}
        />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="glass-soft rounded-xl px-3 py-2">
          <div className="text-[11px] text-slate-400">{t.queueLabel}</div>
          <div className="text-base font-bold font-mono text-white tabular-nums">
            {queueTotal} <span className="text-[11px] font-normal text-slate-400">{t.paxUnit}</span>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">{queueSubLabel}</div>
        </div>
        <div className="glass-soft rounded-xl px-3 py-2">
          <div className="text-[11px] text-slate-400">{t.avgTimeLabel}</div>
          <div className="text-base font-bold font-mono text-white tabular-nums">
            {avgTime !== null ? avgTime.toFixed(1) : '—'}{' '}
            <span className="text-[11px] font-normal text-slate-400">{t.secUnit}</span>
          </div>
          <div className="text-[10px] text-slate-500">{t.avgTimeSub}</div>
        </div>
        <div className="glass-soft rounded-xl px-3 py-2">
          <div className="text-[11px] text-slate-400">{t.servedLabel}</div>
          <div className="text-base font-bold font-mono text-white tabular-nums">
            {served} <span className="text-[11px] font-normal text-slate-400">{t.paxUnit}</span>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">{capacityNote}</div>
        </div>
      </div>
    </motion.article>
  );
}
