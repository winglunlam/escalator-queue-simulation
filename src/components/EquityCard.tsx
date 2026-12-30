import { motion } from 'framer-motion';
import { Scale } from 'lucide-react';
import { Translations } from '../i18n';
import { SimMetricsSnapshot } from '../types';
import { InfoTooltip } from './InfoTooltip';

interface EquityCardProps {
  t: Translations;
  metrics: SimMetricsSnapshot;
}

export function EquityCard({ t, metrics }: EquityCardProps) {
  const {
    walkerAvgTimeLeft,
    standerAvgTimeLeft,
    leftP90,
    rightP90,
    switchedCount,
  } = metrics;

  const walkerSaved =
    walkerAvgTimeLeft !== null && standerAvgTimeLeft !== null
      ? standerAvgTimeLeft - walkerAvgTimeLeft
      : null;

  const p90Diff =
    leftP90 !== null && rightP90 !== null ? leftP90 - rightP90 : null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.14 }}
      className="glass rounded-2xl p-4 sm:p-5 relative z-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-sky-400" />
          <h2 className="text-sm sm:text-base font-bold text-white">{t.equityTitle}</h2>
          <InfoTooltip align="left" title={t.equityTipTitle} text={t.equityTipText} />
        </div>
        <span className="text-xs text-slate-400">{t.equitySub}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="glass-soft rounded-xl p-3 space-y-1 hover:border-amber-500/35 transition-colors">
          <div className="text-[11px] text-slate-400">{t.eqWalkerTitle}</div>
          <div className="text-xl font-extrabold font-mono text-amber-300 tabular-nums">
            {walkerAvgTimeLeft !== null ? `${walkerAvgTimeLeft.toFixed(1)}s` : '—'}
          </div>
          <div className="text-[11px] text-slate-400">
            {walkerSaved !== null && walkerSaved > 0
              ? t.eqWalkerSaved(walkerSaved.toFixed(1))
              : t.eqWaitingSample}
          </div>
        </div>

        <div className="glass-soft rounded-xl p-3 space-y-1 hover:border-sky-500/35 transition-colors">
          <div className="text-[11px] text-slate-400">{t.eqStanderTitle}</div>
          <div className="text-xl font-extrabold font-mono text-sky-300 tabular-nums">
            {standerAvgTimeLeft !== null ? `${standerAvgTimeLeft.toFixed(1)}s` : '—'}
          </div>
          <div className="text-[11px] text-slate-400">
            {switchedCount > 0 ? t.eqSwitched(switchedCount) : t.eqNoSwitch}
          </div>
        </div>

        <div className="glass-soft rounded-xl p-3 space-y-1 hover:border-rose-500/35 transition-colors">
          <div className="inline-flex items-center gap-1 text-[11px] text-slate-400">
            <span>{t.eqP90LeftTitle}</span>
            <InfoTooltip align="left" title={t.eqP90TipTitle} text={t.eqP90TipText} />
          </div>
          <div className="text-xl font-extrabold font-mono text-rose-300 tabular-nums">
            {leftP90 !== null ? `${leftP90.toFixed(1)}s` : '—'}
          </div>
          <div className="text-[11px] text-slate-500">{t.eqP90SubLeft}</div>
        </div>

        <div className="glass-soft rounded-xl p-3 space-y-1 hover:border-emerald-500/35 transition-colors">
          <div className="text-[11px] text-slate-400">{t.eqP90RightTitle}</div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold font-mono text-emerald-300 tabular-nums">
              {rightP90 !== null ? `${rightP90.toFixed(1)}s` : '—'}
            </span>
            {p90Diff !== null && Math.abs(p90Diff) >= 1 && (
              <span
                className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded ${
                  p90Diff > 0
                    ? 'bg-emerald-500/20 text-emerald-200'
                    : 'bg-amber-500/20 text-amber-200'
                }`}
              >
                {p90Diff > 0 ? `-${p90Diff.toFixed(1)}s` : `+${Math.abs(p90Diff).toFixed(1)}s`}
              </span>
            )}
          </div>
          <div className="text-[11px] text-slate-500">{t.eqP90SubRight}</div>
        </div>
      </div>
    </motion.section>
  );
}
