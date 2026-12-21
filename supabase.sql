create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  phone text not null,
  date date not null,
  time_slot text not null,
  stylist text,
  services text[] not null,
  status text not null default 'Pending',
  created_at timestamptz not null default now(),
  unique(date, time_slot)
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name_fr text not null,
  name_en text not null,
  price numeric,
  available boolean not null default true
);

insert into public.services (name_fr,name_en,price)
select * from (values
 ('Brushing','Blow-Dry Styling',30),('Coupe + brushing','Cut + blow-dry',130),('Coiffure bouclée','Curly hairstyling',70),
 ('Coiffure','Hairstyling',70),('Bain capillaire + masque','Hair bath + mask',30),('Coloration racines','Root colouring',150),
 ('Coloration complète','Full colouring',300),('Balayage / mèches','Balayage / highlights',500),('Soin cheveux','Hair treatment',200),
 ('Soin protéiné','Protein treatment',150),('Chignon / coiffure mariée','Bridal / updo styling',150),
 ('Vernis permanent','Semi-permanent gel polish',100),('Vernis permanent + design','Gel polish with design',120),
 ('Manucure classique','Classic manicure',50),('Pédicure classique','Classic pedicure',100),('Manucure spa','Spa manicure',100),
 ('Pédicure spa','Spa pedicure',150),('Faux ongles + permanent','Nail tips + gel polish',180),('Capsule + BIAB','Capsules + BIAB',250),
 ('Gel / construction','Gel / nail extensions',300),('Dépose','Soak-off removal',40),('Nail art','Custom nail art',50),
 ('Soin visage classique','Classic facial',200),('HydraFacial','Hydrafacial',300),('Soin visage mariée','Bridal glow facial',400),
 ('Visage','Facial waxing',70),('Duvet','Upper-lip fuzz',20),('Menton','Chin waxing',20),('Demi-bras','Half arm waxing',50),
 ('Bras complets','Full arm waxing',80),('Aisselles','Underarm waxing',30),('Demi-jambes','Half-leg waxing',60),('Jambes complètes','Full-leg waxing',100),
 ('Maillot','Bikini line waxing',100),('Corps complet','Full body waxing',350),('Sourcils','Brow shaping',20),('Extension de cils','Classic lash extensions',50),
 ('Extension cil à cil','Classic 1-to-1 lash extensions',100),('Cils permanents','Permanent lashes',300),('Sourcils + coloration','Brows + tinting',50),
 ('Manucure japonaise','Japanese Manicure',200),('Manucure japonaise + pédicure spa','Japanese Manicure + spa pedicure',300),
 ('Maquillage jour / invité','Soft glam / guest makeup',100),('Maquillage soirée','Party glam makeup',150),('Maquillage mariée','Bridal glam makeup',null),
 ('Pack Style It Up','Style It Up Pack',430),('Pack Mariage','Wedding Pack',350),('Pack Mariée','Bridal Pack',null)
) as v(name_fr,name_en,price)
where not exists (select 1 from public.services s where s.name_fr=v.name_fr and s.name_en=v.name_en and s.price is not distinct from v.price);

alter table public.appointments enable row level security;
create policy "Public insert appointments" on public.appointments for insert to anon with check (true);
create policy "Public read appointment slots" on public.appointments for select to anon using (true);
