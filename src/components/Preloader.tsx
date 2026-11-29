import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1800;
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setCount(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(() => {
          setGone(true);
          onDone();
        }, 1100);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  if (gone) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
        exit={{ y: '-100%' }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Second curtain lagging behind for layered exit */}
        <motion.div
          className="absolute inset-0 bg-[#111111]"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.12 }}
        />

        <motion.div
          className="relative flex flex-col items-center gap-8"
          animate={exiting ? { opacity: 0, y: -40 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeIn' }}
        >
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-6xl tracking-[0.1em] text-bone md:text-8xl"
            >
              VOID
            </motion.h1>
          </div>

          {/* Progress line */}
          <div className="h-px w-48 overflow-hidden bg-ink-line md:w-64">
            <motion.div
              className="h-full bg-bone"
              style={{ width: `${count}%` }}
            />
          </div>

          <span className="font-mono text-[11px] tracking-[0.4em] text-ink-dim">
            {String(count).padStart(3, '0')}%
          </span>
        </motion.div>

        <span className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-faint">
          Tunis · Streetwear
        </span>
      </motion.div>
    </AnimatePresence>
  );
}
