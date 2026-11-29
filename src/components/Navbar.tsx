import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const navVariants = {
  hidden: { y: -80 },
  visible: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Navbar({ cartCount, onCartOpen, introDone }: { cartCount: number; onCartOpen: () => void; introDone: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 140 && y > lastY);
      setLastY(y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastY]);

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate={introDone ? 'visible' : 'hidden'}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="border-b border-ink-line bg-ink/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
            <a
              href="#top"
              className="transition-colors duration-300 hover:text-boneoff"
            >
              <Logo />
            </a>

            <nav className="hidden items-center gap-10 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim md:flex">
              <a href="#shop" className="link-sweep hover:text-bone transition-colors">Shop</a>
              <a href="#faq" className="link-sweep hover:text-bone transition-colors">FAQ</a>
            </nav>

            <button
              onClick={onCartOpen}
              className="group relative flex items-center gap-3 border border-ink-line px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bone transition-all duration-300 hover:border-bone hover:bg-bone hover:text-ink"
            >
              Panier
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold transition-all duration-300 ${
                  cartCount > 0 ? 'scale-110 bg-bone text-ink group-hover:bg-ink group-hover:text-bone' : 'bg-ink-soft text-ink-faint'
                }`}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
