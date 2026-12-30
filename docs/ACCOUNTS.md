# Turning on accounts

Built and waiting for keys. Supabase (open source, free tier) holds accounts; the rules are in `supabase/schema.sql`, tested by `supabase/test.sql`.

1. Make a free project at supabase.com (pick the Canada region). Paste `supabase/schema.sql` into the SQL editor and run it.
2. Google sign-in: create an OAuth client in Google Cloud console, then add its ID and secret under Authentication > Providers > Google. Set the site address under Authentication > URL configuration.
3. CAPTCHA: make a free Cloudflare Turnstile widget (free, not open source). Put its secret under Authentication > Attack protection.
4. Put the project URL, the anon (public) key and the Turnstile site key in `src/accounts.js`. Never put the service_role key or any secret in the repository.
5. Sign in once, then make yourself admin in the SQL editor: `insert into public.admins select id from auth.users where email = 'YOUR EMAIL';`

## Before real families use it
- A privacy policy and parent consent step. Canada's privacy commissioner has a children's privacy code; have it checked against that.
- A way for a parent to delete their account and children.
- Email sending: Supabase's built-in sender is heavily limited; add your own SMTP.
- The role menu on this device is only a preview switch. Real admin rights come from the `admins` table.
