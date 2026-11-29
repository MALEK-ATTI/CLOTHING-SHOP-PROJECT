/*
# Seed VOID shop products

1. Tables modified
- `products`: inserts the 3 products from the shop if missing.
  - "LETS FORGET" long sleeve: preorder, 61.60 DT (was 88), white, ribbed knit.
  - "DESIRE" long sleeve: preorder, 61.60 DT (was 88), ecru, waffle knit.
  - AMBITIOUS jorts: in stock, 67 DT, black and grey.

2. Notes
- Rows are matched on `slug` with ON CONFLICT DO NOTHING so re-running is safe.
*/

INSERT INTO products (slug, name, description, price, old_price, badge, colors, sizes, details, sort_order)
VALUES
  (
    'lets-forget',
    '"LETS FORGET" LONG SLEEVE',
    'Long sleeve en maille côtelée, coupe près du corps. Grand script « Lets Forget Raven » sur le devant, « Never Forget » dans le dos et monogramme brodé-imprimé sur la manche. Blanc.',
    61.60, 88.00, 'PREORDER',
    ARRAY['Blanc'], ARRAY['S','M','L','XL'],
    ARRAY['Maille côtelée, coupe près du corps','Script « Lets Forget Raven » devant','« Never Forget » dans le dos','Monogramme brodé-imprimé sur la manche'],
    1
  ),
  (
    'desire',
    '"DESIRE" LONG SLEEVE',
    'Long sleeve en maille gaufrée, coupe ample. Colombe dessinée avec grand script « Desire » sur le devant et calligraphie sur les manches. Écru.',
    61.60, 88.00, 'PREORDER',
    ARRAY['Écru'], ARRAY['S','M','L','XL'],
    ARRAY['Maille gaufrée, coupe ample','Colombe dessinée + script « Desire » devant','Calligraphie sur les manches'],
    2
  ),
  (
    'jorts',
    'AMBITIOUS JORTS',
    'Jort oversize en molleton, coupe ample et longueur genoux. Grand logo script imprimé sur la jambe. Disponible en noir et en gris.',
    67.00, NULL, 'IN_STOCK',
    ARRAY['Noir','Gris'], ARRAY['S','M','L','XL'],
    ARRAY['Molleton épais, coupe oversize','Longueur genoux','Grand logo script sur la jambe'],
    3
  )
ON CONFLICT (slug) DO NOTHING;
