import { AnimatePresence, motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface InfoTooltipProps {
  title?: string;
  text: string;
  align?: 'left' | 'right' | 'center';
}

export function InfoTooltip({ title, text, align = 'center' }: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [open]);

  const posClass =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  return (
    <span
      ref={wrapperRef}
      className="relative inline-flex items-center align-middle"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={title ? `${title} 說明` : '顯示說明'}
        className="text-slate-500 hover:text-sky-300 focus:text-sky-300 transition outline-none cursor-help p-0.5 -m-0.5"
      >
        <HelpCircle className="w-3.5 h-3.5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 3, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            role="tooltip"
            className={`absolute bottom-full mb-2 z-50 w-56 sm:w-64 p-2.5 rounded-xl bg-slate-900/95 border border-slate-600/70 shadow-2xl shadow-black/50 backdrop-blur-md text-left pointer-events-none ${posClass}`}
          >
            {title && (
              <div className="text-[11px] font-bold text-white mb-0.5">{title}</div>
            )}
            <p className="text-[11px] leading-relaxed text-slate-300 font-normal">
              {text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
