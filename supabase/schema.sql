-- KumarKademy accounts. Run once in the Supabase SQL editor. Every table is locked by row level security.
-- Grown-ups sign in; children are profiles under a parent and never have their own email or password.
create table public.accounts (
  id uuid primary key references auth.users on delete cascade,
  role text not null default 'parent' check (role in ('parent','teacher')),
  created_at timestamptz not null default now());
-- Admins are added by hand in the SQL editor. No policy lets the website write here.
create table public.admins (id uuid primary key references auth.users on delete cascade);
create table public.children (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null default auth.uid() references auth.users on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 20),
  grade int not null default 1 check (grade between 1 and 8),
  progress jsonb not null default '{}' check (pg_column_size(progress) < 200000),
  updated_at timestamptz not null default now());
create table public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  code text not null unique default upper(substr(replace(gen_random_uuid()::text,'-',''),1,8)));
create table public.class_members (
  class_id uuid references public.classes on delete cascade,
  child_id uuid references public.children on delete cascade,
  primary key (class_id, child_id));

create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as
  $$ select exists(select 1 from public.admins where id = auth.uid()) $$;
create function public.is_teacher() returns boolean language sql stable security definer set search_path = '' as
  $$ select exists(select 1 from public.accounts where id = auth.uid() and role = 'teacher') $$;
create function public.teaches(child uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists(select 1 from public.class_members m join public.classes c on c.id = m.class_id
       where m.child_id = child and c.teacher_id = auth.uid()) and public.is_teacher() $$;
create function public.teaches_class(cls uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists(select 1 from public.classes where id = cls and teacher_id = auth.uid()) $$;
create function public.owns(child uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists(select 1 from public.children where id = child and parent_id = auth.uid()) $$;
-- A parent joins a class only by knowing its code; the class list itself stays private.
create function public.join_class(child uuid, join_code text) returns text language plpgsql security definer set search_path = '' as $$
declare c public.classes;
begin
  if not public.owns(child) then raise exception 'not your child'; end if;
  select * into c from public.classes where code = upper(trim(join_code));
  if c.id is null then raise exception 'no class with that code'; end if;
  insert into public.class_members values (c.id, child) on conflict do nothing;
  return c.name;
end $$;
create function public.new_account() returns trigger language plpgsql security definer set search_path = '' as
  $$ begin insert into public.accounts(id) values (new.id); return new; end $$;
create trigger on_signup after insert on auth.users for each row execute function public.new_account();

alter table public.accounts enable row level security;
alter table public.admins enable row level security;
alter table public.children enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
create policy "see own account" on public.accounts for select using (id = auth.uid() or public.is_admin());
create policy "admin sets roles" on public.accounts for update using (public.is_admin()) with check (public.is_admin());
create policy "see own admin row" on public.admins for select using (id = auth.uid());
create policy "parent manages children" on public.children for all using (parent_id = auth.uid()) with check (parent_id = auth.uid());
create policy "teacher reads pupils" on public.children for select using (public.teaches(id));
create policy "teacher manages classes" on public.classes for all
  using (teacher_id = auth.uid() and public.is_teacher()) with check (teacher_id = auth.uid() and public.is_teacher());
create policy "see members" on public.class_members for select using (public.owns(child_id) or public.teaches_class(class_id));
create policy "leave a class" on public.class_members for delete using (public.owns(child_id) or public.teaches_class(class_id));
revoke all on public.accounts, public.admins, public.children, public.classes, public.class_members from anon;
