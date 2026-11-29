import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/types';
import { useReveal } from '@/lib/hooks';

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  product: Product;
  index: number;
  onAdd: (product: Product, size: string, color: string | null) => void;
};

export default function ProductCard({ product, index, onAdd }: Props) {
  const { ref, visible } = useReveal(0.15);
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(product.colors[0] ?? null);
  const [added, setAdded] = useState(false);

  const isPreorder = product.badge === 'PREORDER';
  const discount =
    product.old_price != null
      ? Math.round((1 - product.price / product.old_price) * 100)
      : null;

  const handleAdd = () => {
    if (!size) return;
    onAdd(product, size, color);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 3) * 0.12 }}
      className="group border border-ink-line bg-ink-soft/40 transition-colors duration-500 hover:border-bone/30"
    >
      {/* Visual block — typographic artwork */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#151515] to-[#090909]">
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <span className="font-display text-4xl leading-none tracking-tight text-bone/90 md:text-5xl">
            {product.slug === 'jorts' ? 'JORTS' : product.slug === 'desire' ? 'DESIRE' : 'LETS FORGET'}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-faint">
            VOID — {product.sizes.join(' · ')}
          </span>
        </motion.div>

        {/* Badges */}
        <div className="absolute left-4 top-4 flex flex-col gap-2">
          <span
            className={`px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
              isPreorder ? 'bg-bone text-ink' : 'border border-ink-line bg-ink/70 text-bone backdrop-blur'
            }`}
          >
            {isPreorder ? 'Pré-commande' : 'En stock'}
          </span>
          {discount != null && (
            <span className="border border-ink-line bg-ink/70 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-bone backdrop-blur">
              -{discount}%
            </span>
          )}
        </div>

        <span className="absolute bottom-4 right-4 font-display text-6xl text-bone/5 transition-colors duration-500 group-hover:text-bone/15">
          0{index + 1}
        </span>
      </div>

      {/* Details */}
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-lg leading-tight tracking-wide text-bone md:text-xl">
            {product.name}
          </h3>
          <div className="shrink-0 text-right">
            {product.old_price != null && (
              <span className="mr-2 font-mono text-xs text-ink-faint line-through">
                {formatPrice(product.old_price)}
              </span>
            )}
            <span className={`font-mono text-sm font-bold ${discount != null ? 'text-bone' : 'text-bone'}`}>
              {formatPrice(product.price)}
            </span>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-dim">{product.description}</p>

        {/* Colors */}
        {product.colors.length > 0 && (
          <div className="mt-6">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">Couleur</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-300 ${
                    color === c
                      ? 'border-bone bg-bone text-ink'
                      : 'border-ink-line text-ink-dim hover:border-bone/50 hover:text-bone'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sizes */}
        <div className="mt-5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">Taille</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`h-10 w-12 border font-mono text-xs transition-all duration-300 ${
                  size === s
                    ? 'border-bone bg-bone text-ink'
                    : 'border-ink-line text-ink-dim hover:border-bone/50 hover:text-bone'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {size === null && <p className="mt-2 font-mono text-[10px] text-ink-dim">Choisis une taille</p>}
        </div>

        {/* Add button */}
        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.97 }}
          className={`mt-7 flex w-full items-center justify-center gap-3 border px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.25em] transition-colors duration-300 ${
            added
              ? 'border-bone bg-bone text-ink'
              : 'border-bone text-bone hover:bg-bone hover:text-ink'
          }`}
        >
          {added ? (
            <>
              <Check size={14} strokeWidth={3} /> Ajouté au panier
            </>
          ) : (
            <>
              <Plus size={14} strokeWidth={3} /> Commander
            </>
          )}
        </motion.button>
      </div>
    </motion.article>
  );
}
