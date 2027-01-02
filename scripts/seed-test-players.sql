-- Seed three TEST players onto the board.
--
-- Run this in Supabase Dashboard -> SQL editor. It runs with superuser
-- privileges, so it can insert directly into auth.users (the admin API
-- route normally used for this needs the service role key, which the
-- CLI masks from agents).
--
-- Every player is prefixed "TEST-" so you can strip them with
-- scripts/remove-test-players.sql (or by running the clean-up script
-- in the repo).

do $$
declare
  free_slogan uuid;
  new_user_id uuid;
  test record;
begin
  -- Grab one free slogan to attach to each test player.
  select id into free_slogan
  from public.slogans
  where unlock_rule = 'free'
  limit 1;

  for test in select * from (values
    ('TEST-Sofia M.', 'BR', 'south_america'::region),
    ('TEST-Liam O.',  'IE', 'europe'::region),
    ('TEST-Aroha P.', 'NZ', 'oceania'::region)
  ) as t(display_name, country_code, region)
  loop
    new_user_id := gen_random_uuid();

    insert into auth.users (
      id,
      instance_id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      created_at,
      updated_at,
      raw_app_meta_data,
      raw_user_meta_data,
      is_super_admin,
      is_sso_user,
      is_anonymous
    ) values (
      new_user_id,
      '00000000-0000-0000-0000-000000000000',
      'authenticated',
      'authenticated',
      lower(replace(test.display_name, 'TEST-', 'test-')) || '-' || substr(new_user_id::text, 1, 8) || '@worldleader.test',
      -- Placeholder bcrypt hash. Nobody will ever sign in as these accounts.
      crypt(gen_random_uuid()::text, gen_salt('bf')),
      now(),
      now(),
      now(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      jsonb_build_object('display_name', test.display_name, 'test_seed', true),
      false,
      false,
      false
    );

    perform public.join_board(
      p_user_id       => new_user_id,
      p_display_name  => test.display_name,
      p_country_code  => test.country_code,
      p_region        => test.region,
      p_slogan_id     => free_slogan
    );

    raise notice 'Created % (auth user %)', test.display_name, new_user_id;
  end loop;
end $$;

-- Show the resulting board.
select position, display_name, country_code, region
from public.players
order by position;
