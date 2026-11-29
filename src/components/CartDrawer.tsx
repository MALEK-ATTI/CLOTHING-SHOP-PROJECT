import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Check, Loader2 } from 'lucide-react';
import type { CartItem } from '@/lib/types';
import { formatPrice } from '@/lib/types';
import { supabase } from '@/lib/supabase';

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onRemove: (index: number) => void;
};

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function CartDrawer({ open, items, onClose, onRemove }: Props) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const total = items.reduce((sum, item) => sum + item.product.price, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setStatus('sending');
    setErrorMsg('');

    const rows = items.map((item) => ({
      product_id: item.product.id,
      product_name: item.product.name,
      size: item.size,
      color: item.color,
      full_name: fullName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim() || null,
      unit_price: item.product.price,
    }));

    const { error } = await supabase.from('orders').insert(rows);

    if (error) {
      setErrorMsg(
        error.message.includes('row-level')
          ? 'Vérifie tes informations : nom, téléphone et ville sont requis.'
          : 'Une erreur est survenue. Réessaie dans un instant.',
      );
      setStatus('error');
      return;
    }
    setStatus('done');
  };

  const reset = () => {
    setStatus('idle');
    setFullName('');
    setPhone('');
    setCity('');
    setAddress('');
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-ink/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <motion.aside
        className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col border-l border-ink-line bg-ink-soft"
        initial={false}
        animate={{ x: open ? 0 : '100%' }}
        transition={{ duration: 0.55, ease: EASE }}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-ink-line px-6 py-5">
          <h3 className="font-display text-lg tracking-widest text-bone">PANIER ({items.length})</h3>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center border border-ink-line text-ink-dim transition-all duration-300 hover:rotate-90 hover:border-bone hover:text-bone"
            aria-label="Fermer le panier"
          >
            <X size={16} />
          </button>
        </div>

        {status === 'done' ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex h-16 w-16 items-center justify-center rounded-full border border-bone bg-bone text-ink"
            >
              <Check size={28} strokeWidth={3} />
            </motion.span>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5, ease: EASE }}>
              <p className="font-display text-xl tracking-wide text-bone">COMMANDE REÇUE</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                Merci. Chaque commande est confirmée par téléphone avant production. Paiement à la livraison.
              </p>
            </motion.div>
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5, ease: EASE }}
              onClick={() => {
                reset();
                onClose();
              }}
              className="border border-bone px-8 py-3.5 font-mono text-xs uppercase tracking-[0.25em] text-bone transition-colors duration-300 hover:bg-bone hover:text-ink"
            >
              Continuer
            </motion.button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <p className="font-display text-2xl tracking-wide text-bone/20">VIDE</p>
            <p className="text-sm text-ink-dim">Ton panier est vide pour le moment.</p>
            <button
              onClick={onClose}
              className="link-sweep mt-2 font-mono text-xs uppercase tracking-[0.25em] text-bone"
            >
              Voir le shop
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto">
            {/* Items */}
            <div className="divide-y divide-ink-line">
              <AnimatePresence initial={false}>
                {items.map((item, i) => (
                  <motion.div
                    key={`${item.product.id}-${item.size}-${item.color}-${i}`}
                    layout
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="flex items-center gap-4 px-6 py-5"
                  >
                    <div className="flex h-16 w-14 shrink-0 items-center justify-center border border-ink-line bg-gradient-to-b from-[#161616] to-[#0a0a0a]">
                      <span className="font-display text-[9px] tracking-widest text-bone/70">VOID</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-xs uppercase tracking-[0.12em] text-bone">
                        {item.product.name}
                      </p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                        {item.size}
                        {item.color ? ` · ${item.color}` : ''}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="font-mono text-xs font-bold text-bone">{formatPrice(item.product.price)}</span>
                      <button
                        type="button"
                        onClick={() => onRemove(i)}
                        className="text-ink-faint transition-colors hover:text-bone"
                        aria-label="Retirer l'article"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Form */}
            <div className="space-y-4 border-t border-ink-line px-6 py-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">Tes informations</p>
              {(
                [
                  ['Nom complet', fullName, setFullName, 'text'],
                  ['Téléphone', phone, setPhone, 'tel'],
                  ['Ville', city, setCity, 'text'],
                  ['Adresse (optionnel)', address, setAddress, 'text'],
                ] as const
              ).map(([label, value, setValue, type]) => (
                <input
                  key={label}
                  type={type}
                  required={label !== 'Adresse (optionnel)'}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder={label}
                  className="w-full border border-ink-line bg-ink px-4 py-3.5 font-mono text-sm text-bone placeholder:text-ink-faint outline-none transition-colors duration-300 focus:border-bone"
                />
              ))}

              <div className="flex items-center justify-between border-t border-ink-line pt-5">
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink-dim">Total</span>
                <span className="font-display text-xl text-bone">{formatPrice(total)}</span>
              </div>
              <p className="font-mono text-[10px] leading-relaxed tracking-[0.1em] text-ink-faint">
                Paiement à la livraison · Confirmation par téléphone avant production
              </p>

              {status === 'error' && (
                <p className="border border-ink-line bg-ink-soft px-4 py-3 font-mono text-xs text-bone">
                  {errorMsg}
                </p>
              )}

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-3 border border-bone bg-bone px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.25em] text-ink transition-opacity duration-300 disabled:opacity-50"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> Envoi...
                  </>
                ) : (
                  'Confirmer la commande'
                )}
              </motion.button>
            </div>
          </form>
        )}
      </motion.aside>
    </>
  );
}
