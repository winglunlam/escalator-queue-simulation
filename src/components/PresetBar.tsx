import { motion } from 'framer-motion';
import { PRESETS } from '../constants';
import { Translations } from '../i18n';
import { PresetConfig, PresetKey } from '../types';

interface PresetBarProps {
  t: Translations;
  activePreset: PresetKey | null;
  onSelectPreset: (preset: PresetConfig) => void;
}

export function PresetBar({ t, activePreset, onSelectPreset }: PresetBarProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05 }}
      className="glass rounded-2xl p-3 sm:p-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 shrink-0">
          {t.presetsTitle}
        </span>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const isActive = activePreset === preset.key;
            const localized = t.presets[preset.key];
            return (
              <button
                key={preset.key}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={`relative px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium border transition ${
                  isActive
                    ? 'border-emerald-500/55 text-emerald-200'
                    : 'border-slate-700/80 bg-slate-800/50 text-slate-200 hover:border-slate-500'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePresetBg"
                    className="absolute inset-0 rounded-xl bg-emerald-500/20"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{localized ? localized.label : preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
