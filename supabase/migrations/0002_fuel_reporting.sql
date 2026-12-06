-- Extend each user's private fuel log for the starter plan's mileage reports.
-- Existing fuel rows remain refill entries; their existing ODO/amount/litres data is preserved.
alter table public.fuel_logs
  add column if not exists entry_type text not null default 'refill',
  add column if not exists trip1 numeric(12,1),
  add column if not exists trip2 numeric(12,1),
  add column if not exists rate numeric(10,2),
  add column if not exists payment_method text,
  add column if not exists is_estimated boolean not null default false;

-- Preserve estimated starter entries separately from confirmed spending.
update public.fuel_logs
set is_estimated = true
where note like 'ESTIMATE:%' and is_estimated = false;

-- Recover Trip 1 and Trip 2 values preserved in historical entry notes.
update public.fuel_logs
set trip1 = coalesce(trip1, nullif(substring(note from 'Trip[[:space:]]+1:?[[:space:]]*([0-9]+[.]?[0-9]*)[[:space:]]*km'), '')::numeric),
    trip2 = coalesce(trip2, nullif(substring(note from 'Trip[[:space:]]+2:?[[:space:]]*([0-9]+[.]?[0-9]*)[[:space:]]*km'), '')::numeric)
where note ~* 'Trip[[:space:]]+[12]:?[[:space:]]*[0-9]';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'fuel_logs_entry_type_check'
      and conrelid = 'public.fuel_logs'::regclass
  ) then
    alter table public.fuel_logs
      add constraint fuel_logs_entry_type_check
      check (entry_type in ('refill', 'reading'));
  end if;
end;
$$;

-- RLS and the existing owner-only fuel policy are unchanged.
