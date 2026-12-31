-- Preset campaign slogans. These are the only slogans players can use;
-- free-text slogans are explicitly out of scope for version one.
-- Matches the slogan picker screen and the join flow.

insert into slogans (text, unlock_rule) values
  -- Starter set (free for everyone)
  ('Just here for the view.',                                                     'free'),
  ('Paid actual money for this.',                                                 'free'),
  ('Putting this on my résumé.',                                                  'free'),
  ('I don''t know why I''m here either.',                                         'free'),
  ('Tell my boss I''m busy.',                                                     'free'),
  ('Peaked in high school. Until now.',                                           'free'),

  -- Earned by what happens to you
  ('Sorry, not sorry.',                                                           'after_coup'),
  ('I''ll be back.',                                                              'after_overthrown'),

  -- Cabinet (positions 1 to 10)
  ('Cabinet member. My dog is proud.',                                            'cabinet'),

  -- Supreme (position 1)
  ('Mum said I would never amount to anything, look at me now... leader of the world.', 'supreme')
on conflict do nothing;
