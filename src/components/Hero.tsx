import { motion } from 'framer-motion';
import { useReveal } from '@/lib/hooks';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero({ introDone }: { introDone: boolean }) {
  const { ref } = useReveal(0.2);
  const show = introDone;

  return (
    <section id="top" ref={ref} className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden">
      {/* Background type */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={show ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 2, ease: EASE, delay: 0.2 }}
      >
        <span className="select-none font-display text-[26vw] leading-none tracking-tighter text-bone/[0.045]">
          VOID
        </span>
      </motion.div>

      {/* Rotating badge */}
      <motion.div
        className="absolute right-8 top-28 hidden md:block lg:right-24"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={show ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, ease: EASE, delay: 1.1 }}
      >
        <div className="relative flex h-32 w-32 items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
            <defs>
              <path id="circlePath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-ink-dim font-mono text-[8.5px] uppercase tracking-[0.28em]">
              <textPath href="#circlePath">TUNIS · STREETWEAR · VOID · TUNIS · STREETWEAR ·</textPath>
            </text>
          </svg>
          <span className="h-2 w-2 rotate-45 bg-bone" />
        </div>
      </motion.div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 md:px-10 md:pb-24">
        <motion.p
          className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-dim"
          initial={{ opacity: 0, y: 20 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bone opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-bone" />
          </span>
          Pré-commande ouverte · Livraison partout en Tunisie
        </motion.p>

        <h1 className="font-display text-[13vw] leading-[0.92] tracking-tight text-bone md:text-[9vw]">
          {['LETS', 'FORGET.'].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '115%' }}
                animate={show ? { y: 0 } : {}}
                transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.14 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            className="max-w-md text-base leading-relaxed text-ink-dim md:text-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={show ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE, delay: 1.0 }}
          >
            La collection « Lets Forget » est disponible en pré-commande pour une durée limitée.
            Chaque pièce est produite en quantité restreinte.
          </motion.p>
          <motion.a
            href="#shop"
            className="group inline-flex w-fit items-center gap-4 border border-bone px-8 py-4 font-mono text-xs uppercase tracking-[0.25em] text-bone transition-colors duration-300 hover:bg-bone hover:text-ink"
            initial={{ opacity: 0, y: 30 }}
            animate={show ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE, delay: 1.15 }}
          >
            Voir le shop
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </motion.a>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <div className="h-12 w-px overflow-hidden bg-ink-line">
          <motion.div
            className="h-1/2 w-full bg-bone"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
