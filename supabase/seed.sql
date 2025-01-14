insert into public.notices (id, title, body, posted_at) values
  ('aaaa1111-1111-4111-8111-111111111111', 'Inset Friday', 'School closed Friday 14 Feb. After-school clubs move to Thursday.', '2025-01-20 08:00:00+00'),
  ('bbbb2222-2222-4222-8222-222222222222', 'Swimming term 2', 'Year 3 starts at the baths on Tuesday. Kit in a named bag.', '2025-01-27 08:00:00+00'),
  ('cccc3333-3333-4333-8333-333333333333', 'Packed lunch Friday', 'Kitchen is at a training day. Send a lunch. No nuts.', '2025-02-03 08:00:00+00');

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, recovery_token
) values
(
  '00000000-0000-0000-0000-000000000000',
  '77777777-7777-4777-8777-777777777777',
  'authenticated', 'authenticated', 'lena@aldate.test',
  crypt('aldate-lena', gen_salt('bf')),
  '2025-01-14 09:00:00+00',
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Lena Okonkwo"}',
  '2025-01-14 09:00:00+00', '2025-01-14 09:00:00+00', '', ''
),
(
  '00000000-0000-0000-0000-000000000000',
  '88888888-8888-4888-8888-888888888888',
  'authenticated', 'authenticated', 'office@aldate.test',
  crypt('aldate-office', gen_salt('bf')),
  '2025-01-14 09:02:00+00',
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Office","role":"staff"}',
  '2025-01-14 09:02:00+00', '2025-01-14 09:02:00+00', '', ''
)
on conflict (id) do nothing;
