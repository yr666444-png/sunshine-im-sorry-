create table public.responses(
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 anger_level int not null check(anger_level between 1 and 100),
 mood text not null check(mood in('Calm','A little upset','Upset','Angry','Very angry')),
 upset text not null default '' check(char_length(upset)<=1000),
 wrong text not null default '' check(char_length(wrong)<=1000),
 improve text not null default '' check(char_length(improve)<=1000),
 extra text not null default '' check(char_length(extra)<=1000),
 space_requested boolean not null default false);
alter table public.responses enable row level security;
grant insert on public.responses to anon;
grant select on public.responses to authenticated;
create policy "anyone can submit" on public.responses for insert to anon with check(true);
-- REPLACE with YOUR user id (Authentication > Users):
create policy "only admin reads" on public.responses for select to authenticated
 using(auth.uid()='PASTE-YOUR-ADMIN-USER-UUID');
-- Rate limit: max 5 submissions per hour overall
create function public.limit_rate() returns trigger language plpgsql security definer as $$
begin
 if (select count(*) from public.responses where created_at>now()-interval '1 hour')>=5 then
  raise exception 'Too many submissions, try later'; end if;
 return new; end $$;
create trigger rate_limit before insert on public.responses for each row execute function public.limit_rate();
