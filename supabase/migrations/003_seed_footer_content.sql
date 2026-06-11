-- MANUAL STEP: paste this file's contents into Supabase Dashboard → SQL Editor → New Query → Run

INSERT INTO site_content (section, key, value) VALUES
  ('footer', 'address',         '502, Raj Avenue, Bhaikakanagar, Thaltej, Ahmedabad - 380059, Gujarat, India'),
  ('footer', 'email_primary',   'paryavaranmitra@yahoo.com'),
  ('footer', 'email_secondary', ''),
  ('footer', 'phone_primary',   '+91 97148 39280'),
  ('footer', 'phone_secondary', '+91 94271 73787'),
  ('footer', 'facebook_url',    'https://www.facebook.com/janvikas.paryavaranmitra'),
  ('footer', 'instagram_url',   'https://www.instagram.com/paryavaran__mitra/'),
  ('footer', 'youtube_url',     'https://www.youtube.com/channel/UCnioEwcmpxMU7DeywronzNA'),
  ('footer', 'linkedin_url',    'https://www.linkedin.com/company/paryavaran-mitra/?viewAsMember=true'),
  ('footer', 'human_quote',     'We''re always open to classrooms, collaborations, and conversations.'),
  ('footer', 'gujarati_quote',  'વણ જોઈતું ન સંગ્રહીએ'),
  ('footer', 'gujarati_attr',   '— Mahatma Gandhi'),
  ('footer', 'reg_number',      'E/20934/Ahmedabad'),
  ('footer', 'pan',             'AACTP8594L'),
  ('footer', 'g80_cert',        '80G(5)389/PM/2016-17/587'),
  ('footer', 'cert_12aa',       'AACTP8594L/713/15-16/T-917/12AA'),
  ('footer', 'guidestar_id',    '690'),
  ('footer', 'copyright_year',  '2025'),
  ('footer', 'brand_tagline',   'Gujarat-based environmental NGO working since 1997')
ON CONFLICT (section, key) DO UPDATE SET value = EXCLUDED.value;
