import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Translations } from '../i18n';
import { ChartMetric, ChartPoint } from '../types';

interface LiveChartProps {
  t: Translations;
  history: ChartPoint[];
  activeMetric: ChartMetric;
  onChangeMetric: (metric: ChartMetric) => void;
}

export function LiveChart({ t, history, activeMetric, onChangeMetric }: LiveChartProps) {
  const tabs: { key: ChartMetric; label: string; leftKey: keyof ChartPoint; rightKey: keyof ChartPoint; unit: string }[] = [
    { key: 'throughput', label: t.chartTabThroughput, leftKey: 'leftThroughput', rightKey: 'rightThroughput', unit: t.chartUnitThroughput },
    { key: 'queue', label: t.chartTabQueue, leftKey: 'leftQueue', rightKey: 'rightQueue', unit: t.chartUnitQueue },
    { key: 'avgTime', label: t.chartTabAvgTime, leftKey: 'leftAvgTime', rightKey: 'rightAvgTime', unit: t.chartUnitAvgTime },
  ];

  const current = tabs.find((tab) => tab.key === activeMetric) ?? tabs[0];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.18 }}
      className="glass rounded-2xl p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white">{t.chartTitle}</h2>
          <p className="text-xs text-slate-400">{t.chartSub}</p>
        </div>
        <div className="inline-flex items-center rounded-xl bg-slate-900/90 border border-slate-800 p-1 gap-1 self-start">
          {tabs.map((tab) => {
            const active = tab.key === activeMetric;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onChangeMetric(tab.key)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  active ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="chartTabPill"
                    className="absolute inset-0 rounded-lg bg-slate-700/80"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="gradAmber" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradEmerald" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
            <XAxis
              dataKey="time"
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(148,163,184,0.15)' }}
              tickLine={false}
              minTickGap={24}
            />
            <YAxis
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.94)',
                borderColor: 'rgba(148, 163, 184, 0.25)',
                borderRadius: 12,
                color: '#f8fafc',
                fontSize: 12,
              }}
              formatter={(value: number | string, name: string) => [`${value} ${current.unit}`, name]}
            />
            <Legend wrapperStyle={{ fontSize: 12, color: '#cbd5e1' }} iconType="circle" />
            <Area
              type="monotone"
              dataKey={current.leftKey}
              name={t.chartSeriesLeft}
              stroke="#f59e0b"
              strokeWidth={2.5}
              fill="url(#gradAmber)"
              isAnimationActive={false}
              connectNulls
            />
            <Area
              type="monotone"
              dataKey={current.rightKey}
              name={t.chartSeriesRight}
              stroke="#10b981"
              strokeWidth={2.5}
              fill="url(#gradEmerald)"
              isAnimationActive={false}
              connectNulls
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.section>
  );
}
