/*
# Create products and orders tables

1. New Tables
- `products`
  - `id` (uuid, primary key)
  - `slug` (text, unique, not null) - stable identifier used by the shop UI
  - `name` (text, not null) - product display name
  - `description` (text, not null) - French product description
  - `price` (numeric, not null) - current price in DT
  - `old_price` (numeric, nullable) - original price when discounted
  - `badge` (text, not null) - "PREORDER" or "IN_STOCK"
  - `colors` (text array) - available colors
  - `sizes` (text array) - available sizes
  - `details` (text array) - detail lines shown on product page
  - `sort_order` (integer) - display order
  - `created_at` (timestamp)
- `orders`
  - `id` (uuid, primary key)
  - `product_id` (uuid, references products)
  - `product_name` (text, not null) - snapshot of name at order time
  - `size` (text, not null)
  - `color` (text, nullable)
  - `full_name` (text, not null) - customer name
  - `phone` (text, not null) - customer phone
  - `city` (text, not null) - delivery city
  - `address` (text, nullable) - optional address details
  - `unit_price` (numeric, not null) - price at order time
  - `status` (text, not null, default 'pending')
  - `created_at` (timestamp)

2. Security
- Enable RLS on both tables.
- Single-tenant shop, no sign-in: data is intentionally public.
- Products: anyone can read; only service_role writes.
- Orders: anyone can insert (checkout); reading is restricted to service_role.
- Grants match the policies exactly.

3. Notes
- Seed rows reference products by stable `slug`, never by id, so rebuilds stay correct.
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  price numeric(10, 2) NOT NULL,
  old_price numeric(10, 2),
  badge text NOT NULL DEFAULT 'PREORDER',
  colors text[] NOT NULL DEFAULT '{}',
  sizes text[] NOT NULL DEFAULT '{}',
  details text[] NOT NULL DEFAULT '{}',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id),
  product_name text NOT NULL,
  size text NOT NULL,
  color text,
  full_name text NOT NULL,
  phone text NOT NULL,
  city text NOT NULL,
  address text,
  unit_price numeric(10, 2) NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON products TO anon, authenticated;
GRANT INSERT (product_id, product_name, size, color, full_name, phone, city, address, unit_price) ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "products_select_public" ON products;
CREATE POLICY "products_select_public" ON products
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "orders_insert_public" ON orders;
CREATE POLICY "orders_insert_public" ON orders
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(full_name) > 1 AND length(phone) > 5 AND length(city) > 1
  AND unit_price > 0 AND length(product_name) > 0 AND length(size) > 0
);
