-- =========================================================================
-- ESQUEMA COMPLETO Y SEGURIDAD (RLS) PARA SUPABASE
-- SISTEMA: VERIFICACIÓN STOCK CARRO DE PARO Y KITS (ADT-SRF-FR-025 Versión 2.0)
-- =========================================================================

-- 1. Tabla de Perfiles de Usuarios Clínicos (Vinculada con Supabase Auth)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  name text not null,
  title text not null default 'Personal Clínico',
  role text not null check (role in ('qf', 'nurse', 'admin')),
  professional_id text,
  department text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Habilitar RLS en profiles
alter table public.profiles enable row level security;

create policy "Perfiles visibles para usuarios autenticados"
  on public.profiles for select
  using (auth.role() = 'authenticated');

create policy "Usuarios pueden actualizar su propio perfil"
  on public.profiles for update
  using (auth.uid() = id);

-- 2. Tabla de Carros de Paro y Kits
create table if not exists public.crash_carts (
  id text primary key,
  code text not null unique,
  name text not null,
  service text not null,
  location text not null,
  floor text not null,
  category text not null check (category in ('carro', 'kit')),
  installed_seal text not null,
  installed_seal_date date default current_date not null,
  previous_seal text not null,
  previous_seal_date date,
  last_audit_date date default current_date not null,
  responsible_qf text,
  responsible_nurse text,
  status_compliance numeric(5,2) default 100.0,
  active_lines_count integer default 0,
  total_units_count integer default 0,
  expired_count integer default 0,
  red_count integer default 0,
  amber_count integer default 0,
  green_count integer default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.crash_carts enable row level security;

create policy "Carros visibles para usuarios autenticados"
  on public.crash_carts for select
  using (auth.role() = 'authenticated');

create policy "Personal clínico puede actualizar carros"
  on public.crash_carts for update
  using (auth.role() = 'authenticated');

create policy "Personal clínico puede insertar carros"
  on public.crash_carts for insert
  with check (auth.role() = 'authenticated');

-- 3. Tabla de Medicamentos y Dispositivos Médicos
create table if not exists public.medication_items (
  id text primary key,
  cart_id text references public.crash_carts(id) on delete cascade not null,
  drawer integer default 1 not null,
  drawer_name text not null,
  name text not null,
  concentration text,
  presentation text,
  lot text not null,
  expiration_date text not null,
  days_remaining integer default 999,
  status text not null check (status in ('expired', 'red', 'amber', 'green', 'backorder')),
  standard_quantity integer not null,
  physical_quantity integer not null,
  sanitary_registry text,
  registry_validity text,
  is_high_risk boolean default false,
  requires_refrigeration boolean default false,
  notes text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.medication_items enable row level security;

create policy "Medicamentos visibles para usuarios autenticados"
  on public.medication_items for select
  using (auth.role() = 'authenticated');

create policy "Personal clínico puede actualizar inventario y cantidades"
  on public.medication_items for update
  using (auth.role() = 'authenticated');

create policy "Personal clínico puede insertar nuevos ítems"
  on public.medication_items for insert
  with check (auth.role() = 'authenticated');

-- 4. Tabla de Trazabilidad y Control de Precintos
create table if not exists public.seal_traces (
  id text primary key,
  cart_id text references public.crash_carts(id) on delete cascade not null,
  cart_name text not null,
  cart_code text not null,
  service text not null,
  previous_seal_number text not null,
  previous_seal_date date not null,
  new_seal_number text not null,
  new_seal_date date not null,
  reason text not null check (reason in ('revision_periodica', 'sin_apertura', 'auditoria_externa', 'codigo_azul', 'apertura_rotacion')),
  reason_label text not null,
  observations text,
  responsible_qf text not null,
  qf_title text not null,
  responsible_nurse text not null,
  nurse_title text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.seal_traces enable row level security;

create policy "Precintos visibles para usuarios autenticados"
  on public.seal_traces for select
  using (auth.role() = 'authenticated');

create policy "Personal clínico puede registrar precintos"
  on public.seal_traces for insert
  with check (auth.role() = 'authenticated');

-- 5. Trigger automático para crear perfil cuando un usuario se registra en Auth
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, name, role, title, department)
  values (
    new.id,
    new.email,
    case 
      when new.email like '%mausugu%' or new.raw_user_meta_data->>'username' = '@mausugu' then 'Mauricio Alejandro Suaza Gutierrez'
      else coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1))
    end,
    case 
      when new.email like '%mausugu%' or new.raw_user_meta_data->>'username' = '@mausugu' then 'admin'
      else coalesce(new.raw_user_meta_data->>'role', 'qf')
    end,
    case 
      when new.email like '%mausugu%' or new.raw_user_meta_data->>'username' = '@mausugu' then 'Super Administrador / Q.F.'
      else coalesce(new.raw_user_meta_data->>'title', 'Químico Farmacéutico')
    end,
    'Servicio Farmacéutico Central'
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
