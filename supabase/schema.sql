-- Cloudspot (Cusco) — Esquema inicial para Supabase
-- Ejecuta este script en el SQL Editor de tu proyecto Supabase.

create extension if not exists "pgcrypto";

-- 1. Tabla de productos
create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  name text not null,
  category text not null check (category in ('kits', 'combos', 'cartuchos')),
  badge text,
  description text not null,
  price_pen integer not null check (price_pen > 0),
  compare_at_pen integer,
  specs jsonb not null default '[]'::jsonb,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Tabla de variantes (sabores / colores / stock)
create table if not exists public.product_variants (
  id text primary key,
  product_id text not null references public.products(id) on delete cascade,
  flavor_name text not null,
  color_hex text not null,
  nicotine_pct text not null default '5%',
  puffs text not null default '10K',
  stock integer not null default 0 check (stock >= 0),
  image text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Tabla de pedidos (Cusco)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  customer_name text not null,
  delivery_point text not null,
  payment_method text not null,
  items jsonb not null,
  total_pen integer not null check (total_pen > 0),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'delivered', 'cancelled')),
  created_at timestamptz not null default now()
);

-- Seguridad RLS
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.orders enable row level security;

-- Lectura pública del catálogo activo
drop policy if exists "Lectura publica de productos activos" on public.products;
create policy "Lectura publica de productos activos"
  on public.products for select
  using (active = true);

drop policy if exists "Lectura publica de variantes" on public.product_variants;
create policy "Lectura publica de variantes"
  on public.product_variants for select
  using (true);

-- Creación pública de pedidos desde la tienda
drop policy if exists "Clientes pueden registrar pedidos" on public.orders;
create policy "Clientes pueden registrar pedidos"
  on public.orders for insert
  with check (true);

-- 4. Tabla de reseñas
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author text not null,
  product_name text not null,
  delivery_place text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text not null,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

drop policy if exists "Lectura publica de resenas" on public.reviews;
create policy "Lectura publica de resenas"
  on public.reviews for select
  using (true);

drop policy if exists "Clientes pueden publicar resenas" on public.reviews;
create policy "Clientes pueden publicar resenas"
  on public.reviews for insert
  with check (true);

-- Datos iniciales (Seed)
insert into public.products (id, slug, name, category, badge, description, price_pen, compare_at_pen, specs, sort_order)
values
  (
    'kit-life-pod-eco-ii',
    'kit-life-pod-eco-ii',
    'KIT LIFE POD ECO II',
    'kits',
    'MÁS VENDIDO',
    'Batería recargable de 650 mAh (USB-C) con pantalla LED digital, flujo de aire ajustable + 1 cartucho prellenado de 18 ml (10,000 puffs).',
    70,
    null,
    '[{"label":"BATERÍA","value":"650 mAh"},{"label":"PUFFS","value":"10,000"},{"label":"NICOTINA","value":"5% (50MG)"},{"label":"CARGA","value":"USB-C"}]'::jsonb,
    1
  ),
  (
    'combo-life-pod-eco-ii-extra',
    'combo-life-pod-eco-ii-extra',
    'KIT LIFE POD ECO II + 1 CARTUCHO ADICIONAL',
    'combos',
    'AHORRA S/ 10',
    'Pack completo: equipo Life Pod Eco II (650 mAh, pantalla LED y flujo de aire ajustable) + 2 cartuchos de 18 ml (20K puffs en total).',
    105,
    115,
    '[{"label":"PUFFS","value":"20,000 TOTAL"},{"label":"BATERÍA","value":"650 mAh"},{"label":"LÍQUIDO","value":"18 ML C/U"},{"label":"NICOTINA","value":"5% (50MG)"}]'::jsonb,
    2
  ),
  (
    'cartucho-life-pod-eco-ii-10k',
    'cartucho-life-pod-eco-ii-10k',
    'CARTUCHO LIFE POD ECO II 10K',
    'cartuchos',
    'REPUESTO',
    'Cartucho magnético intercambiable de 18 ml compatible con batería Life Pod Eco II. Tecnología Dual Mesh para sabor limpio hasta el final.',
    45,
    null,
    '[{"label":"PUFFS","value":"10,000"},{"label":"LÍQUIDO","value":"18 ML"},{"label":"RESISTENCIA","value":"DUAL MESH"},{"label":"NICOTINA","value":"5% (50MG)"}]'::jsonb,
    3
  )
on conflict (id) do nothing;

insert into public.product_variants (id, product_id, flavor_name, color_hex, nicotine_pct, puffs, stock, image, sort_order)
values
  ('eco2-pink-berry', 'kit-life-pod-eco-ii', 'Strawberry Ice / Pink', '#E60067', '5%', '10K', 14, '/images/product-eco2-pink.jpg', 1),
  ('eco2-red-apple', 'kit-life-pod-eco-ii', 'Double Apple / Red', '#D92B2B', '5%', '10K', 9, '/images/product-eco2-red.jpg', 2),
  ('combo-pink-blue', 'combo-life-pod-eco-ii-extra', 'Pink Berry + Blue Razz Ice', '#0095D9', '5%', '20K', 8, '/images/product-eco2-combo.jpg', 1),
  ('combo-apple-mint', 'combo-life-pod-eco-ii-extra', 'Double Apple + Cool Mint', '#16A34A', '5%', '20K', 6, '/images/product-eco2-combo.jpg', 2),
  ('cart-blue-razz', 'cartucho-life-pod-eco-ii-10k', 'Blue Razz Ice', '#0095D9', '5%', '10K', 20, '/images/product-eco2-combo.jpg', 1),
  ('cart-watermelon', 'cartucho-life-pod-eco-ii-10k', 'Watermelon Ice', '#E60067', '5%', '10K', 12, '/images/product-eco2-pink.jpg', 2),
  ('cart-double-apple', 'cartucho-life-pod-eco-ii-10k', 'Double Apple', '#D92B2B', '5%', '10K', 11, '/images/product-eco2-red.jpg', 3)
on conflict (id) do nothing;
