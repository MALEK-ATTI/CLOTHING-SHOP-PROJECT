import type { Product } from '@/lib/types';
import ProductCard from './ProductCard';
import { useReveal } from '@/lib/hooks';

type Props = {
  products: Product[];
  loading: boolean;
  onAdd: (product: Product, size: string, color: string | null) => void;
};

export default function Shop({ products, loading, onAdd }: Props) {
  const { ref, visible } = useReveal(0.05);

  return (
    <section id="shop" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mb-14 flex items-end justify-between gap-6`}>
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-dim">01 — Collection</p>
            <h2 className="font-display text-4xl tracking-tight text-bone md:text-6xl">SHOP</h2>
          </div>
          <p className="hidden max-w-xs text-right font-mono text-[11px] uppercase leading-relaxed tracking-[0.15em] text-ink-faint md:block">
            Produit après la clôture, selon les commandes reçues. C'est ce qui nous permet de rester limités.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="animate-pulse border border-ink-line bg-ink-soft/40">
                <div className="aspect-[4/5] bg-ink-soft" />
                <div className="space-y-4 p-6">
                  <div className="h-4 w-3/4 bg-ink-soft" />
                  <div className="h-3 w-full bg-ink-soft" />
                  <div className="h-3 w-2/3 bg-ink-soft" />
                  <div className="h-12 w-full bg-ink-soft" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} onAdd={onAdd} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
