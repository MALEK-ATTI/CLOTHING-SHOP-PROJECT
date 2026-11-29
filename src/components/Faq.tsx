import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '@/lib/hooks';

const EASE = [0.16, 1, 0.3, 1] as const;

const FAQ_ITEMS: { q: string; a: string; tag: string }[] = [
  {
    q: "C'est quoi une pré-commande ?",
    a: 'La pièce est produite après la clôture, en fonction des commandes reçues. C’est ce qui nous permet de rester limités.',
    tag: 'Concept',
  },
  {
    q: 'Quand je reçois ma commande ?',
    a: 'Environ 2 à 3 semaines après la date de clôture. Tu es prévenu dès l’expédition.',
    tag: 'Délais',
  },
  {
    q: 'Comment je paye ?',
    a: 'À la livraison, en espèces. Chaque commande est confirmée par téléphone avant production.',
    tag: 'Paiement',
  },
  {
    q: 'Échange / retour ?',
    a: 'Pas de retour sur les pré-commandes, sauf défaut de fabrication. Dans ce cas, écris-nous sous 48h.',
    tag: 'Retours',
  },
  {
    q: 'Quelle taille choisir ?',
    a: 'La coupe est oversize. Prends ta taille habituelle pour le rendu voulu, une taille en dessous pour moins ample.',
    tag: 'Tailles',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, visible } = useReveal(0.1);

  return (
    <section id="faq" className="relative border-t border-ink-line">
      {/* Ghosted section number */}
      <div className="pointer-events-none absolute right-0 top-10 hidden select-none font-display text-[16rem] leading-none text-bone/[0.03] lg:block">
        02
      </div>

      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-[1fr_1.4fr]">
        {/* Left: sticky editorial block */}
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} lg:sticky lg:top-32 lg:self-start`}>
          <p className="mb-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-dim">
            <span className="h-px w-10 bg-bone/40" />
            02 — Infos
          </p>
          <h2 className="font-display text-5xl leading-[0.95] tracking-tight text-bone md:text-7xl">
            QUESTIONS
            <br />
            <span className="text-ink-dim">&</span> RÉPONSES
          </h2>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-ink-dim">
            Tout ce qu'il faut savoir avant de commander. Une question qui n'est pas listée ? Écris-nous sur
            Instagram, on répond à tout.
          </p>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="group mt-10 inline-flex items-center gap-3 border border-ink-line px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.25em] text-bone transition-all duration-300 hover:border-bone hover:bg-bone hover:text-ink"
          >
            Nous contacter
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Right: numbered accordion */}
        <div className="border-t border-ink-line">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className="border-b border-ink-line">
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="group relative flex w-full items-baseline gap-5 py-7 text-left md:gap-8 md:py-8"
                >
                  <span
                    className={`font-mono text-xs transition-colors duration-300 ${
                      open ? 'text-bone' : 'text-ink-faint group-hover:text-ink-dim'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block font-display text-base tracking-wide transition-all duration-500 md:text-xl ${
                        open ? 'translate-x-2 text-bone' : 'text-ink-dim group-hover:translate-x-2 group-hover:text-bone'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`mt-1 block font-mono text-[10px] uppercase tracking-[0.25em] transition-all duration-500 ${
                        open ? 'translate-x-2 text-ink-dim opacity-100' : 'translate-x-2 opacity-0 group-hover:opacity-60'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </span>
                  <span className="relative flex h-8 w-8 shrink-0 items-center justify-center self-center">
                    <span
                      className={`absolute inset-0 border transition-all duration-500 ${
                        open ? 'scale-100 rotate-45 border-bone' : 'scale-75 border-ink-line group-hover:scale-100 group-hover:border-bone/40'
                      }`}
                    />
                    <span
                      className={`relative text-base leading-none transition-colors duration-500 ${
                        open ? 'text-bone' : 'text-ink-faint group-hover:text-bone'
                      }`}
                      style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)' }}
                    >
                      +
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 8, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE, delay: 0.05 }}
                        className="flex gap-5 pb-8 md:gap-8"
                      >
                        <span className="hidden w-5 shrink-0 border-l border-ink-line md:block" />
                        <p className="max-w-md text-sm leading-relaxed text-ink-dim md:pl-0">{item.a}</p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
