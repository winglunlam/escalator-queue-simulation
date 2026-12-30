import { motion } from 'framer-motion';
import { Globe, Pause, Play, RotateCcw } from 'lucide-react';
import { Lang, Translations } from '../i18n';

interface HeaderProps {
  lang: Lang;
  t: Translations;
  running: boolean;
  speed: number;
  simTime: number;
  onChangeLang: (lang: Lang) => void;
  onToggleRun: () => void;
  onChangeSpeed: (speed: number) => void;
  onReset: () => void;
}

function formatClock(secFloat: number): string {
  const sec = Math.floor(secFloat);
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

export function Header({
  lang,
  t,
  running,
  speed,
  simTime,
  onChangeLang,
  onToggleRun,
  onChangeSpeed,
  onReset,
}: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            {t.liveBadge}
          </span>
          <span className="text-xs font-medium text-slate-400 tracking-wide">
            {t.labTag}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          {t.title}
          <span className="text-slate-400 font-semibold text-base sm:text-xl ml-2 block sm:inline">
            {t.subtitle}
          </span>
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl">
          {t.introPrefix}
          <span className="text-slate-200 font-medium">{t.introHighlight}</span>
          {t.introSuffix}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
        {/* Clear Language Switcher */}
        <div
          className="inline-flex items-center rounded-xl glass p-1 gap-0.5"
          role="group"
          aria-label="Language switch"
        >
          <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1 hidden sm:block" />
          {(['zh', 'en'] as Lang[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onChangeLang(code)}
              className={`relative px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
                lang === code ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {lang === code && (
                <motion.span
                  layoutId="langPill"
                  className="absolute inset-0 rounded-lg bg-sky-500/30 border border-sky-400/40"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{code === 'zh' ? '中文' : 'EN'}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleRun}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition shadow-lg shadow-emerald-500/20 active:scale-95"
        >
          {running ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          <span>{running ? t.pause : t.resume}</span>
        </button>

        <div className="inline-flex items-center rounded-xl glass p-1 gap-0.5" role="group" aria-label="Simulation speed">
          {[1, 2, 4].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChangeSpeed(s)}
              className={`relative px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                speed === s ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {speed === s && (
                <motion.span
                  layoutId="speedPill"
                  className="absolute inset-0 rounded-lg bg-slate-700/80"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{s}×</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium glass hover:bg-slate-800/80 text-slate-200 transition active:scale-95"
        >
          <RotateCcw className="w-4 h-4" />
          {t.reset}
        </button>

        <div className="px-3 py-2 rounded-xl glass-soft text-xs font-mono text-slate-300 tabular-nums">
          {formatClock(simTime)}
        </div>
      </div>
    </motion.header>
  );
}
