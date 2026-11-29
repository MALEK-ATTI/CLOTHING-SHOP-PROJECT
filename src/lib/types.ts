export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  old_price: number | null;
  badge: 'PREORDER' | 'IN_STOCK';
  colors: string[];
  sizes: string[];
  details: string[];
  sort_order: number;
};

export type CartItem = {
  product: Product;
  size: string;
  color: string | null;
};

export function formatPrice(price: number): string {
  const formatted = price.toLocaleString('fr-FR', {
    minimumFractionDigits: price % 1 === 0 ? 0 : 2,
  });
  return `${formatted} DT`;
}
