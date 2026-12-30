import { useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { EquityCard } from './components/EquityCard';
import { EscalatorPanel } from './components/EscalatorPanel';
import { Header } from './components/Header';
import { LiveChart } from './components/LiveChart';
import { PresetBar } from './components/PresetBar';
import { PRESETS } from './constants';
import { useEscalatorSim } from './hooks/useEscalatorSim';
import { Lang, TRANSLATIONS } from './i18n';
import { ChartMetric, PresetConfig, PresetKey } from './types';

export default function App() {
  const defaultPreset = PRESETS[0];
  const [lang, setLang] = useState<Lang>('zh');
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [arrivalRate, setArrivalRate] = useState(defaultPreset.arrivalRate);
  const [riseM, setRiseM] = useState(defaultPreset.riseM);
  const [walkPct, setWalkPct] = useState(defaultPreset.walkPct);
  const [trainBurst, setTrainBurst] = useState(defaultPreset.trainBurst);
  const [impatienceThreshold, setImpatienceThreshold] = useState(defaultPreset.impatienceThreshold);
  const [autoHeightDecay, setAutoHeightDecay] = useState(defaultPreset.autoHeightDecay);
  const [bulkyPct, setBulkyPct] = useState(defaultPreset.bulkyPct);
  const [activePreset, setActivePreset] = useState<PresetKey | null>(defaultPreset.key);
  const [chartMetric, setChartMetric] = useState<ChartMetric>('throughput');

  const t = TRANSLATIONS[lang];
  const scenarioTag = activePreset ? (t.presets[activePreset]?.shortName ?? t.customTag) : t.customTag;

  const { refs, metrics, history, reset } = useEscalatorSim({
    running,
    speed,
    arrivalRate,
    riseM,
    walkPct,
    trainBurst,
    impatienceThreshold,
    autoHeightDecay,
    bulkyPct,
  });

  const handleSelectPreset = (preset: PresetConfig) => {
    setActivePreset(preset.key);
    setArrivalRate(preset.arrivalRate);
    setRiseM(preset.riseM);
    setWalkPct(preset.walkPct);
    setTrainBurst(preset.trainBurst);
    setImpatienceThreshold(preset.impatienceThreshold);
    setAutoHeightDecay(preset.autoHeightDecay);
    setBulkyPct(preset.bulkyPct);
    reset({
      riseM: preset.riseM,
      walkPct: preset.walkPct,
      autoHeightDecay: preset.autoHeightDecay,
      bulkyPct: preset.bulkyPct,
    });
  };

  const markCustom = () => {
    setActivePreset(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-5">
      <Header
        lang={lang}
        t={t}
        running={running}
        speed={speed}
        simTime={metrics.simTime}
        onChangeLang={setLang}
        onToggleRun={() => setRunning((r) => !r)}
        onChangeSpeed={setSpeed}
        onReset={() => reset()}
      />

      <PresetBar t={t} activePreset={activePreset} onSelectPreset={handleSelectPreset} />

      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <ControlPanel
          t={t}
          arrivalRate={arrivalRate}
          riseM={riseM}
          walkPct={walkPct}
          trainBurst={trainBurst}
          impatienceThreshold={impatienceThreshold}
          autoHeightDecay={autoHeightDecay}
          bulkyPct={bulkyPct}
          scenarioTag={scenarioTag}
          metrics={metrics}
          onChangeArrival={(v) => { markCustom(); setArrivalRate(v); }}
          onChangeRise={(v) => { markCustom(); setRiseM(v); }}
          onChangeWalk={(v) => { markCustom(); setWalkPct(v); }}
          onToggleTrainBurst={() => { markCustom(); setTrainBurst((b) => !b); }}
          onChangeImpatience={(v) => { markCustom(); setImpatienceThreshold(v); }}
          onToggleAutoHeightDecay={() => { markCustom(); setAutoHeightDecay((d) => !d); }}
          onChangeBulky={(v) => { markCustom(); setBulkyPct(v); }}
        />

        <div className="xl:col-span-8 flex flex-col gap-3">
          {/* Inline Legend Bar right above the two escalators */}
          <div className="glass-soft rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs text-slate-300">
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {t.legendTitle}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.5)]" />
                <span>{t.legendWalk}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 relative mr-1">
                  <span className="absolute -right-1.5 top-0.5 w-1.5 h-2 rounded-[1px] bg-indigo-200 border border-indigo-900" />
                </span>
                <span>{t.legendBulky}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                <span className="text-slate-400">{t.legendStandLeft}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 ring-1 ring-rose-100" />
                <span className="text-rose-200/90">{t.legendSwitched}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="text-emerald-200/90">{t.legendStandRight}</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            <EscalatorPanel
              t={t}
              title={t.leftTitle}
              badge="Walk / Stand"
              subtitle={t.leftSubtitle}
              accent="amber"
              throughput={metrics.leftThroughput}
              queueTotal={metrics.leftQueueTotal}
              queueSubLabel={t.leftQueueSub(metrics.leftQueueWalk, metrics.leftQueueStand)}
              avgTime={metrics.leftAvgTime}
              served={metrics.leftServed}
              capacityNote={t.leftCapNote}
              simRef={refs.left}
              simTimeRef={refs.simTime}
              stepOffsetRef={refs.stepOffset}
              riseM={riseM}
              delay={0.12}
            />
            <EscalatorPanel
              t={t}
              title={t.rightTitle}
              badge="Stand Both"
              subtitle={t.rightSubtitle}
              accent="emerald"
              throughput={metrics.rightThroughput}
              queueTotal={metrics.rightQueueTotal}
              queueSubLabel={t.rightQueueSub(metrics.rightQueueL, metrics.rightQueueR)}
              avgTime={metrics.rightAvgTime}
              served={metrics.rightServed}
              capacityNote={t.rightCapNote}
              simRef={refs.right}
              simTimeRef={refs.simTime}
              stepOffsetRef={refs.stepOffset}
              riseM={riseM}
              delay={0.16}
            />
          </div>
        </div>
      </section>

      <EquityCard t={t} metrics={metrics} />

      <LiveChart
        t={t}
        history={history}
        activeMetric={chartMetric}
        onChangeMetric={setChartMetric}
      />
    </div>
  );
}
