-- SIMORINA FASHION — Supabase → SQL Editor-এ পুরোটা পেস্ট করে Run করুন

create table public.products (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  price integer not null check (price > 0),
  sale_price integer check (sale_price > 0 and sale_price < price),
  fabric text not null default '',
  work text not null default '',
  categories text[] not null default '{}',
  colors text[] not null default '{}',
  sizes text[] not null default '{Unstitched,S,M,L,XL}',
  images text[] not null check (cardinality(images) > 0),
  in_stock boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique check (order_code ~ '^#ORD-[A-Z0-9]{4}$'),
  customer_name text not null check (char_length(customer_name) between 2 and 80),
  phone text not null check (phone ~ '^01[3-9][0-9]{8}$'),
  address text not null check (char_length(address) between 8 and 400),
  delivery_area text not null check (delivery_area in ('inside','outside')),
  items jsonb not null,
  subtotal integer not null,
  delivery_charge integer not null,
  total integer not null,
  status text not null default 'Pending' check (status in ('Pending','Confirmed','Delivered','Cancelled')),
  created_at timestamptz not null default now()
);

-- কারা admin (শুধু লগইন করলেই admin হয় না)
create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

-- কাস্টমার ব্রাউজার থেকে দাম বদলে দিতে না পারে: সার্ভারেই দাম হিসাব হয়
create function public.price_order() returns trigger
language plpgsql security definer set search_path = '' as $$
declare item jsonb; p public.products; n int; clean jsonb := '[]'; sum int := 0;
begin
  if jsonb_typeof(new.items) <> 'array' or jsonb_array_length(new.items) not between 1 and 30 then
    raise exception 'invalid items';
  end if;
  for item in select * from jsonb_array_elements(new.items) loop
    select * into p from public.products where id = item->>'product_id' and in_stock;
    if not found then raise exception 'product unavailable'; end if;
    n := (item->>'qty')::int;
    if n is null or n not between 1 and 20
       or not coalesce(item->>'size' = any(p.sizes), false)
       or not coalesce(item->>'color' = any(p.colors), false) then
      raise exception 'invalid item';
    end if;
    sum := sum + coalesce(p.sale_price, p.price) * n;
    clean := clean || jsonb_build_object('product_id', p.id, 'name', p.title, 'size', item->>'size',
      'color', item->>'color', 'qty', n, 'price', coalesce(p.sale_price, p.price));
  end loop;
  new.items := clean;
  new.subtotal := sum;
  new.delivery_charge := case new.delivery_area when 'inside' then 80 else 150 end;
  new.total := sum + new.delivery_charge;
  new.status := 'Pending';
  new.created_at := now();
  return new;
end $$;

create trigger price_order before insert on public.orders
for each row execute function public.price_order();

-- Row Level Security
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.admins enable row level security;

create policy "anyone reads products" on public.products for select using (true);
create policy "admin adds products" on public.products for insert to authenticated with check (public.is_admin());
create policy "admin edits products" on public.products for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin deletes products" on public.products for delete to authenticated using (public.is_admin());

create policy "anyone places orders" on public.orders for insert to anon, authenticated with check (status = 'Pending');
create policy "admin reads orders" on public.orders for select to authenticated using (public.is_admin());
create policy "admin updates orders" on public.orders for update to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant insert on public.orders to anon, authenticated;
grant select, update on public.orders to authenticated;

-- ছবির জন্য public bucket
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "admin uploads images" on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());
create policy "admin reads images" on storage.objects for select to authenticated
  using (bucket_id = 'product-images' and public.is_admin());
create policy "admin deletes images" on storage.objects for delete to authenticated
  using (bucket_id = 'product-images' and public.is_admin());

-- শুরুর ৩টি প্রোডাক্ট (দাম পরে Admin Panel থেকে ঠিক করুন)
insert into public.products (id, title, price, sale_price, fabric, work, categories, colors, sizes, images) values
('simorina-grey', 'গ্রে পেইজলি এমব্রয়ডারি থ্রি-পিস', 2850, 2450, 'Lawn', 'গলা ও বুকে রঙিন সুতার এমব্রয়ডারি ও সিকোয়েন্স, প্রিন্টেড ওড়না', '{new,unstitched}', '{Grey}', '{Unstitched}',
 '{assets/images/products/grey-1.jpg,assets/images/products/grey-2.jpg,assets/images/products/grey-3.jpg}'),
('simorina-pink', 'রানি পিংক সিকোয়েন্স পার্টি থ্রি-পিস', 4500, 3950, 'Silk blend', 'গোল্ডেন সিকোয়েন্স জাল নকশা, কাজ করা অর্গানজা ওড়না', '{new,unstitched,party}', '{Pink}', '{Unstitched}',
 '{assets/images/products/pink-1.jpg,assets/images/products/pink-2.jpg,assets/images/products/pink-3.jpg,assets/images/products/pink-4.jpg}'),
('simorina-purple', 'রয়্যাল পার্পল অর্গানজা থ্রি-পিস', 5200, null, 'Organza', 'ইয়োক ও হাতায় গোল্ডেন-নেভি এমব্রয়ডারি', '{unstitched,party}', '{Purple}', '{Unstitched}',
 '{assets/images/products/purple-1.jpg,assets/images/products/purple-2.jpg,assets/images/products/purple-3.jpg,assets/images/products/purple-4.jpg}');

-- শেষ ধাপ (আলাদা করে চালান):
-- ১) Authentication → Users → Add user দিয়ে নিজের email/password বানান
-- ২) নিচের লাইনে email বসিয়ে, শুরুর "--" মুছে Run করুন
-- insert into public.admins select id from auth.users where email = 'you@example.com';

-- ===== Hero banners =====
create table public.hero_banners (
  id uuid primary key default gen_random_uuid(),
  eyebrow text not null default 'New Collection',
  headline text not null default '' check (char_length(headline) <= 120),
  subheadline text not null default '' check (char_length(subheadline) <= 300),
  cta_label text not null default 'Shop Now' check (char_length(cta_label) <= 60),
  cta_link text not null default '#products',
  image_url text not null check (image_url ~ '^(https://|assets/)'),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.hero_banners enable row level security;
create policy "anyone reads active banners" on public.hero_banners for select using (is_active or public.is_admin());
create policy "admin adds banners" on public.hero_banners for insert to authenticated with check (public.is_admin());
create policy "admin edits banners" on public.hero_banners for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin deletes banners" on public.hero_banners for delete to authenticated using (public.is_admin());
grant select on public.hero_banners to anon, authenticated;
grant insert, update, delete on public.hero_banners to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('hero-banners', 'hero-banners', true, 5242880, '{image/jpeg,image/png,image/webp}')
on conflict (id) do nothing;
create policy "admin uploads banner images" on storage.objects for insert to authenticated
  with check (bucket_id = 'hero-banners' and public.is_admin());
create policy "admin reads banner images" on storage.objects for select to authenticated
  using (bucket_id = 'hero-banners' and public.is_admin());
create policy "admin deletes banner images" on storage.objects for delete to authenticated
  using (bucket_id = 'hero-banners' and public.is_admin());

-- বর্তমান ব্যানারটাই প্রথম ব্যানার
insert into public.hero_banners (eyebrow, headline, subheadline, cta_label, cta_link, image_url) values
('নতুন কালেকশন', E'উৎসবের সাজে\nমনের মতো থ্রি-পিস', 'এমব্রয়ডারি, প্রিন্ট আর পার্টি ওয়্যার — সারা বাংলাদেশে ডেলিভারি।', 'Shop Now · কেনাকাটা করুন', '#products', 'assets/images/products/pink-3.jpg');

-- ===== Customer reviews ও Blog =====
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 60),
  role text not null default '' check (char_length(role) <= 60),
  rating int not null check (rating between 1 and 5),
  comment text not null check (char_length(btrim(comment)) between 5 and 600),
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;
create policy "read approved reviews" on public.reviews for select using (is_approved or public.is_admin());
create policy "anyone sends a review" on public.reviews for insert to anon, authenticated with check (is_approved = false);
create policy "admin updates reviews" on public.reviews for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin deletes reviews" on public.reviews for delete to authenticated using (public.is_admin());
revoke all on public.reviews from anon, authenticated;
grant select on public.reviews to anon, authenticated;
grant insert (name, role, rating, comment) on public.reviews to anon, authenticated;
grant update (is_approved), delete on public.reviews to authenticated;

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 160),
  body text not null check (char_length(body) between 1 and 20000),
  image_url text not null default '' check (image_url = '' or image_url ~ '^(https://|assets/)'),
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.blog_posts enable row level security;
create policy "read published posts" on public.blog_posts for select using (is_published or public.is_admin());
create policy "admin adds posts" on public.blog_posts for insert to authenticated with check (public.is_admin());
create policy "admin updates posts" on public.blog_posts for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin deletes posts" on public.blog_posts for delete to authenticated using (public.is_admin());
revoke all on public.blog_posts from anon, authenticated;
grant select on public.blog_posts to anon, authenticated;
grant insert, update, delete on public.blog_posts to authenticated;

-- ===== কাস্টমার অ্যাকাউন্ট: নিজের অর্ডার দেখা =====
alter table public.orders add column if not exists user_id uuid default auth.uid() references auth.users(id) on delete set null;
create index if not exists orders_user_id_idx on public.orders(user_id);
create policy "customers read own orders" on public.orders for select to authenticated using (user_id = auth.uid());
alter policy "anyone places orders" on public.orders with check (status = 'Pending' and (user_id is null or user_id = auth.uid()));

-- ===== লগইন করা কাস্টমারের প্রথম অর্ডারে ফ্রি ডেলিভারি =====
do $mig$
declare def text := pg_get_functiondef('public.price_order'::regproc); marker text := 'new.total := sum + new.delivery_charge;';
begin
  if position(marker in def) = 0 then raise exception 'marker not found'; end if;
  execute replace(def, marker, $add$new.user_id := auth.uid();
  if new.user_id is not null and not exists (
    select 1 from public.orders o where o.status <> 'Cancelled'
      and (o.user_id = new.user_id or right(regexp_replace(o.phone, '\D', '', 'g'), 11) = right(regexp_replace(new.phone, '\D', '', 'g'), 11))
  ) then
    new.delivery_charge := 0;
  end if;
  new.total := sum + new.delivery_charge;$add$);
end $mig$;

-- ===== প্রোডাক্ট ডিটেইলস ও প্রোডাক্ট রিভিউ =====
alter table public.products add column if not exists details text not null default '' check (char_length(details) <= 3000);
alter table public.reviews add column if not exists product_id text references public.products(id) on delete set null;
create index if not exists reviews_product_id_idx on public.reviews(product_id);
grant insert (product_id) on public.reviews to anon, authenticated;

-- ===== আগে SQL Editor থেকে যোগ হওয়া অংশ (এই ফাইলে ছিল না) =====
alter table public.products add column if not exists sku text;
create table if not exists public.site_settings (id integer primary key, data jsonb not null default '{}');

-- ===== নতুন অ্যাডমিন প্যানেল =====
create table public.product_private (
  product_id text primary key references public.products(id) on delete cascade,
  cost_price numeric check (cost_price >= 0),
  stock_qty integer check (stock_qty >= 0)
);
create table public.order_meta (
  order_id uuid primary key references public.orders(id) on delete cascade,
  courier text not null default '', notes text not null default '' check (char_length(notes) <= 2000)
);
create table public.order_returns (
  order_id uuid primary key references public.orders(id) on delete cascade,
  refund integer not null default 0 check (refund >= 0),
  note text not null default '' check (char_length(note) <= 2000),
  created_at timestamptz not null default now()
);
create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code = upper(btrim(code)) and char_length(code) between 3 and 30),
  discount_type text not null default 'percent' check (discount_type in ('percent','fixed')),
  discount_value numeric not null check (discount_value > 0),
  min_order integer not null default 0 check (min_order >= 0),
  max_uses integer check (max_uses > 0),
  used_count integer not null default 0,
  expiry_date date,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  check (discount_type <> 'percent' or discount_value <= 100)
);
create table public.activity_logs (
  id bigint generated always as identity primary key,
  actor text not null default '', action text not null, table_name text not null, item text not null default '',
  created_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['product_private','order_meta','order_returns','coupons'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('create policy "admin only" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;
alter table public.activity_logs enable row level security;
revoke all on public.activity_logs from anon, authenticated;
grant select on public.activity_logs to authenticated;
create policy "admin reads logs" on public.activity_logs for select to authenticated using (public.is_admin());

create function public.log_admin_action() returns trigger
language plpgsql security definer set search_path = '' as $$
declare r jsonb := to_jsonb(case when tg_op = 'DELETE' then old else new end);
begin
  if public.is_admin() then
    insert into public.activity_logs (actor, action, table_name, item)
    values (coalesce(auth.jwt()->>'email', ''), tg_op, tg_table_name,
      left(coalesce(r->>'order_code', r->>'title', r->>'code', r->>'name', r->>'headline', r->>'id', ''), 160));
  end if;
  return null;
end $$;
revoke execute on function public.log_admin_action() from public, anon, authenticated;
do $$ declare t text; begin
  foreach t in array array['products','orders','hero_banners','coupons','blog_posts','reviews'] loop
    execute format('create trigger log_admin_action after insert or update or delete on public.%I for each row execute function public.log_admin_action()', t);
  end loop;
end $$;

-- অর্ডার: Shipped স্ট্যাটাস, ম্যানুয়াল অর্ডার, কুপন
alter table public.orders drop constraint orders_status_check;
alter table public.orders add constraint orders_status_check check (status in ('Pending','Confirmed','Shipped','Delivered','Cancelled'));
alter table public.orders add column manual boolean not null default false;
alter table public.orders add column coupon_code text;
alter table public.orders add column discount integer not null default 0;
create policy "admin adds manual orders" on public.orders for insert to authenticated with check (public.is_admin());
create policy "admin deletes orders" on public.orders for delete to authenticated using (public.is_admin());
grant delete on public.orders to authenticated;

create function public.coupon_discount(p_code text, p_subtotal integer) returns integer
language sql stable security definer set search_path = '' as $$
  select least(p_subtotal, floor(case c.discount_type when 'percent' then p_subtotal * c.discount_value / 100 else c.discount_value end)::int)
  from public.coupons c
  where c.code = upper(btrim(p_code)) and c.active and p_subtotal >= c.min_order
    and (c.expiry_date is null or c.expiry_date >= (now() at time zone 'Asia/Dhaka')::date)
    and (c.max_uses is null or c.used_count < c.max_uses)
$$;
revoke execute on function public.coupon_discount(text, integer) from public;
grant execute on function public.coupon_discount(text, integer) to anon, authenticated;

create or replace function public.price_order() returns trigger
language plpgsql security definer set search_path = '' as $$
declare item jsonb; p public.products; n int; clean jsonb := '[]'; sum int := 0; cfg jsonb; d int;
begin
  -- অ্যাডমিন প্যানেল থেকে হাতে তোলা অর্ডার: দাম অ্যাডমিন যা দিয়েছেন তাই
  if new.manual and public.is_admin() then
    new.user_id := null;
    return new;
  end if;
  new.manual := false;
  if jsonb_typeof(new.items) <> 'array' or jsonb_array_length(new.items) not between 1 and 30 then
    raise exception 'invalid items';
  end if;
  for item in select * from jsonb_array_elements(new.items) loop
    select * into p from public.products where id = item->>'product_id' and in_stock;
    if not found then raise exception 'product unavailable'; end if;
    n := (item->>'qty')::int;
    if n is null or n not between 1 and 20
       or not coalesce(item->>'size' = any(p.sizes), false)
       or not coalesce(item->>'color' = any(p.colors), false) then
      raise exception 'invalid item';
    end if;
    sum := sum + coalesce(p.sale_price, p.price) * n;
    clean := clean || jsonb_build_object('product_id', p.id, 'sku', p.sku, 'name', p.title, 'size', item->>'size',
      'color', item->>'color', 'qty', n, 'price', coalesce(p.sale_price, p.price));
  end loop;
  new.items := clean;
  new.subtotal := sum;
  select data->'settings' into cfg from public.site_settings where id = 1;
  new.delivery_charge := case new.delivery_area
    when 'inside' then coalesce((cfg->>'feeInside')::int, 80)
    else coalesce((cfg->>'feeOutside')::int, 150) end;
  new.user_id := auth.uid();
  -- লগইন করা কাস্টমারের প্রথম অর্ডারে ডেলিভারি ফ্রি (একই অ্যাকাউন্ট বা ফোনে আগে অর্ডার থাকলে নয়)
  if new.user_id is not null and not exists (
    select 1 from public.orders o where o.status <> 'Cancelled'
      and (o.user_id = new.user_id or right(regexp_replace(o.phone, '\D', '', 'g'), 11) = right(regexp_replace(new.phone, '\D', '', 'g'), 11))
  ) then
    new.delivery_charge := 0;
  end if;
  new.discount := 0;
  new.coupon_code := nullif(upper(btrim(new.coupon_code)), '');
  if new.coupon_code is not null then
    d := public.coupon_discount(new.coupon_code, sum);
    if d is null then raise exception 'invalid coupon'; end if;
    update public.coupons set used_count = used_count + 1
      where code = new.coupon_code and (max_uses is null or used_count < max_uses);
    if not found then raise exception 'invalid coupon'; end if;
    new.discount := d;
  end if;
  new.total := sum - new.discount + new.delivery_charge;
  new.status := 'Pending';
  new.created_at := now();
  return new;
end $$;

-- ===== জেন্ডার ও স্টিচিং; প্রথম অর্ডারের ফ্রি ডেলিভারি বাদ =====
alter table public.products add column if not exists gender text not null default 'women' check (gender in ('women','kids'));
alter table public.products add column if not exists stitching text not null default 'unstitched' check (stitching in ('unstitched','stitched','both'));
do $do$
declare def text := pg_get_functiondef('public.price_order'::regproc);
  a int := position('  if new.user_id is not null and not exists (' in def);
  b int := position('  new.discount := 0;' in def);
begin
  if a > 0 and b > a then execute left(def, a - 1) || substr(def, b); end if;
end $do$;
