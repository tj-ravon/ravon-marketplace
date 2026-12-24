-- RAVON initial marketplace schema
-- Currency amounts are stored in minor units (diram): 100 = 1 TJS.
-- Apply with Supabase CLI after reviewing the target project.

create extension if not exists pgcrypto;

create type public.app_role as enum ('customer', 'seller', 'courier', 'admin');
create type public.store_status as enum ('pending', 'active', 'suspended', 'rejected');
create type public.product_status as enum ('draft', 'pending', 'published', 'rejected', 'archived');
create type public.order_status as enum ('pending', 'confirmed', 'preparing', 'ready_for_pickup', 'in_delivery', 'delivered', 'cancelled', 'refunded');
create type public.delivery_status as enum ('assigned', 'accepted', 'picked_up', 'in_transit', 'delivered', 'failed', 'cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text unique,
  avatar_url text,
  preferred_language text not null default 'tg' check (preferred_language in ('tg','ru','en')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete restrict,
  name text not null check (length(trim(name)) between 2 and 120),
  description text not null default '',
  logo_url text,
  status public.store_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.categories(id) on delete set null,
  name_tg text not null,
  name_ru text not null,
  name_en text not null,
  slug text not null unique,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete restrict,
  category_id uuid references public.categories(id) on delete set null,
  title_tg text not null,
  title_ru text not null,
  title_en text not null,
  description_tg text not null default '',
  description_ru text not null default '',
  description_en text not null default '',
  price_minor bigint not null check (price_minor > 0),
  currency char(3) not null default 'TJS' check (currency = 'TJS'),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  status public.product_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt_text text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique(product_id, storage_path)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number bigint generated always as identity unique,
  customer_id uuid not null references auth.users(id) on delete restrict,
  status public.order_status not null default 'pending',
  currency char(3) not null default 'TJS' check (currency = 'TJS'),
  subtotal_minor bigint not null check (subtotal_minor >= 0),
  delivery_fee_minor bigint not null default 1000 check (delivery_fee_minor >= 0),
  commission_minor bigint not null default 0 check (commission_minor >= 0),
  total_minor bigint not null check (total_minor >= 0),
  delivery_address jsonb not null,
  customer_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (total_minor = subtotal_minor + delivery_fee_minor)
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  product_id uuid references public.products(id) on delete set null,
  store_id uuid not null references public.stores(id) on delete restrict,
  product_title text not null,
  unit_price_minor bigint not null check (unit_price_minor > 0),
  quantity integer not null check (quantity > 0),
  line_total_minor bigint not null check (line_total_minor = unit_price_minor * quantity),
  created_at timestamptz not null default now()
);

create table public.delivery_assignments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete restrict,
  courier_id uuid references auth.users(id) on delete restrict,
  status public.delivery_status not null default 'assigned',
  assigned_at timestamptz not null default now(),
  accepted_at timestamptz,
  delivered_at timestamptz,
  updated_at timestamptz not null default now()
);

-- Sellers may edit store/product content but cannot approve themselves.
create or replace function public.prevent_self_moderation()
returns trigger
language plpgsql
set search_path = ''
as $
begin
  if new.status is distinct from old.status
     and coalesce(auth.role(), '') <> 'service_role'
     and not public.has_role((select auth.uid()), 'admin'::public.app_role) then
    raise exception 'Only an administrator may change moderation status';
  end if;
  return new;
end;
$;

create trigger stores_prevent_self_moderation
before update on public.stores
for each row execute procedure public.prevent_self_moderation();

create trigger products_prevent_self_moderation
before update on public.products
for each row execute procedure public.prevent_self_moderation();

create table public.delivery_events (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.delivery_assignments(id) on delete cascade,
  actor_id uuid not null references auth.users(id) on delete restrict,
  status public.delivery_status not null,
  note text not null default '',
  location jsonb,
  created_at timestamptz not null default now()
);

create index products_store_status_idx on public.products(store_id, status);
create index products_category_status_idx on public.products(category_id, status);
create index orders_customer_created_idx on public.orders(customer_id, created_at desc);
create index order_items_store_idx on public.order_items(store_id, order_id);
create index delivery_assignments_courier_status_idx on public.delivery_assignments(courier_id, status);

-- Security-definer helpers avoid recursive RLS policy evaluation.
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.user_roles ur
    where ur.user_id = _user_id and ur.role = _role
  );
$$;

create or replace function public.can_view_order(_order_id uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.orders o
    where o.id = _order_id
      and (
        o.customer_id = (select auth.uid())
        or public.has_role((select auth.uid()), 'admin'::public.app_role)
        or exists (
          select 1 from public.order_items oi
          join public.stores s on s.id = oi.store_id
          where oi.order_id = o.id and s.owner_id = (select auth.uid())
        )
        or exists (
          select 1 from public.delivery_assignments da
          where da.order_id = o.id and da.courier_id = (select auth.uid())
        )
      )
  );
$$;

revoke all on function public.has_role(uuid, public.app_role) from public;
revoke all on function public.can_view_order(uuid) from public;
grant execute on function public.has_role(uuid, public.app_role) to authenticated;
grant execute on function public.can_view_order(uuid) to authenticated;

-- Profile creation is automatic; users cannot assign themselves privileged roles.
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), new.phone);
  insert into public.user_roles (user_id, role)
  values (new.id, 'customer'::public.app_role);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.stores enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.delivery_assignments enable row level security;
alter table public.delivery_events enable row level security;

create policy "profiles_select_self_or_admin" on public.profiles
for select to authenticated
using (id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role));
create policy "profiles_update_self_or_admin" on public.profiles
for update to authenticated
using (id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role))
with check (id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "roles_select_self_or_admin" on public.user_roles
for select to authenticated
using (user_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role));
create policy "roles_admin_manage" on public.user_roles
for all to authenticated
using (public.has_role((select auth.uid()), 'admin'::public.app_role))
with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "stores_public_active" on public.stores
for select to anon using (status = 'active');
create policy "stores_authenticated_read" on public.stores
for select to authenticated
using (status = 'active' or owner_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role));
create policy "stores_seller_create_own" on public.stores
for insert to authenticated
with check (owner_id = (select auth.uid()) and status = 'pending'
  and public.has_role((select auth.uid()), 'seller'::public.app_role));
create policy "stores_owner_or_admin_update" on public.stores
for update to authenticated
using (owner_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role))
with check (owner_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "categories_read_active_anon" on public.categories
for select to anon using (is_active);
create policy "categories_read_active_authenticated" on public.categories
for select to authenticated using (is_active);
create policy "categories_admin_manage" on public.categories
for all to authenticated
using (public.has_role((select auth.uid()), 'admin'::public.app_role))
with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "products_read_published_anon" on public.products
for select to anon
using (status = 'published' and exists (
  select 1 from public.stores s where s.id = store_id and s.status = 'active'
));
create policy "products_read_authenticated" on public.products
for select to authenticated
using (
  (status = 'published' and exists (
    select 1 from public.stores s where s.id = store_id and s.status = 'active'
  ))
  or exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
  or public.has_role((select auth.uid()), 'admin'::public.app_role)
);
create policy "products_seller_create" on public.products
for insert to authenticated
with check (
  status = 'draft'
  and public.has_role((select auth.uid()), 'seller'::public.app_role)
  and exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
);
create policy "products_seller_update" on public.products
for update to authenticated
using (exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid())))
with check (
  status in ('draft', 'pending')
  and exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
);
create policy "products_admin_manage" on public.products
for all to authenticated
using (public.has_role((select auth.uid()), 'admin'::public.app_role))
with check (public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "product_images_read_published_anon" on public.product_images
for select to anon
using (exists (select 1 from public.products p join public.stores s on s.id = p.store_id
  where p.id = product_id and p.status = 'published' and s.status = 'active'));
create policy "product_images_read_authenticated" on public.product_images
for select to authenticated
using (
  exists (select 1 from public.products p join public.stores s on s.id = p.store_id
    where p.id = product_id and (
      (p.status = 'published' and s.status = 'active')
      or s.owner_id = (select auth.uid())
      or public.has_role((select auth.uid()), 'admin'::public.app_role)
    ))
);
create policy "product_images_store_owner_manage" on public.product_images
for all to authenticated
using (
  exists (select 1 from public.products p join public.stores s on s.id = p.store_id
    where p.id = product_id and (s.owner_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role)))
)
with check (
  exists (select 1 from public.products p join public.stores s on s.id = p.store_id
    where p.id = product_id and (s.owner_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role)))
);

create policy "orders_read_participants" on public.orders
for select to authenticated using (public.can_view_order(id));
create policy "order_items_read_participants" on public.order_items
for select to authenticated using (public.can_view_order(order_id));

create policy "delivery_assignments_read_participants" on public.delivery_assignments
for select to authenticated
using (
  courier_id = (select auth.uid())
  or public.can_view_order(order_id)
  or public.has_role((select auth.uid()), 'admin'::public.app_role)
);
create policy "delivery_assignments_courier_update" on public.delivery_assignments
for update to authenticated
using (courier_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role))
with check (courier_id = (select auth.uid()) or public.has_role((select auth.uid()), 'admin'::public.app_role));

create policy "delivery_events_read_participants" on public.delivery_events
for select to authenticated
using (exists (
  select 1 from public.delivery_assignments da
  where da.id = assignment_id and (
    da.courier_id = (select auth.uid())
    or public.can_view_order(da.order_id)
    or public.has_role((select auth.uid()), 'admin'::public.app_role)
  )
));
create policy "delivery_events_courier_insert" on public.delivery_events
for insert to authenticated
with check (
  actor_id = (select auth.uid())
  and exists (select 1 from public.delivery_assignments da
    where da.id = assignment_id and da.courier_id = (select auth.uid()))
);

-- Deliberately no client INSERT policy for orders/order_items or role escalation.
-- Checkout, payment confirmation, refunds and privileged state transitions must
-- be implemented as validated server-side RPC/Edge Function operations.
