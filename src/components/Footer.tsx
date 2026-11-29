import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import Logo from './Logo';
import { useReveal } from '@/lib/hooks';

export default function Footer() {
  const { ref, visible } = useReveal(0.2);

  return (
    <footer className="relative overflow-hidden border-t border-ink-line">
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-5 py-20 md:px-10`}>
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-dim">Reste connecté</p>
            <a
              href="#top"
              className="block overflow-hidden transition-colors duration-300 hover:text-boneoff"
            >
              <motion.span
                className="block"
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <Logo size="text-6xl md:text-8xl" />
                <span className="text-ink-dim">.</span>
              </motion.span>
            </a>
          </div>

          <div className="flex flex-col gap-6 md:items-end">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-ink-dim transition-colors duration-300 hover:text-bone"
            >
              <Instagram size={16} className="transition-transform duration-300 group-hover:scale-110" />
              Instagram
            </a>
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.15em] text-ink-faint md:text-right">
              Livraison partout en Tunisie
              <br />
              Paiement à la livraison
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ink-line pt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} VOID — Tous droits réservés</span>
          <span>Pré-commande · Éditions limitées</span>
        </div>
      </div>
    </footer>
  );
}
