import { useCallback, useEffect, useState } from 'react';
import Preloader from '@/components/Preloader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import InfoStrip from '@/components/InfoStrip';
import Shop from '@/components/Shop';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { supabase } from '@/lib/supabase';
import type { CartItem, Product } from '@/lib/types';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('sort_order', { ascending: true });
      if (!active) return;
      if (error || !data) {
        setLoading(false);
        return;
      }
      setProducts(
        data.map((row: Product) => ({
          ...row,
          colors: row.colors ?? [],
          sizes: row.sizes ?? [],
          details: row.details ?? [],
        })),
      );
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const addToCart = useCallback((product: Product, size: string, color: string | null) => {
    setItems((prev) => [...prev, { product, size, color }]);
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  useEffect(() => {
    document.body.style.overflow = introDone && !cartOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone, cartOpen]);

  return (
    <div className="grain min-h-screen bg-ink text-bone">
      <Preloader onDone={() => setIntroDone(true)} />
      <Navbar cartCount={items.length} onCartOpen={() => setCartOpen(true)} introDone={introDone} />
      <main>
        <Hero introDone={introDone} />
        <Marquee />
        <InfoStrip />
        <Shop products={products} loading={loading} onAdd={addToCart} />
        <Faq />
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        items={items}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
      />
    </div>
  );
}
