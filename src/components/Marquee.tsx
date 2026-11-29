export default function Marquee() {
  const items = [
    'PRÉ-COMMANDE OUVERTE',
    'LIVRAISON PARTOUT EN TUNISIE',
    'PAIEMENT À LA LIVRAISON',
    'ÉDITIONS LIMITÉES',
  ];
  const row = [...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-ink-line bg-bone py-3">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {row.map((item, i) => (
              <span
                key={`${copy}-${i}`}
                className="flex items-center whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.25em] text-ink"
              >
                <span className="px-6">{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-ink" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
