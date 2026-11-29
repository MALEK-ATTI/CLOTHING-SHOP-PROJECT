import { motion } from 'framer-motion';
import { Truck, Phone, Banknote, PackageCheck } from 'lucide-react';
import { useReveal } from '@/lib/hooks';

const EASE = [0.16, 1, 0.3, 1] as const;

const FEATURES = [
  { icon: Truck, label: 'Livraison partout en Tunisie' },
  { icon: Banknote, label: 'Paiement à la livraison' },
  { icon: Phone, label: 'Confirmation par téléphone' },
  { icon: PackageCheck, label: 'Produites en série limitée' },
];

export default function InfoStrip() {
  const { ref } = useReveal(0.2);

  return (
    <section ref={ref} className="border-y border-ink-line">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
            className="group flex flex-col gap-4 px-6 py-10 transition-colors duration-500 hover:bg-ink-soft/60 md:px-8 md:py-14"
          >
            <span className="flex h-10 w-10 items-center justify-center border border-ink-line text-ink-dim transition-all duration-500 group-hover:border-bone group-hover:text-bone">
              <Icon size={16} strokeWidth={1.5} />
            </span>
            <span className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-ink-dim transition-colors duration-300 group-hover:text-bone">
              {label}
            </span>
            <span className="font-display text-xs text-bone/10 transition-colors duration-500 group-hover:text-bone/25">
              0{i + 1}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
