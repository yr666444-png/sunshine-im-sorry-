# Sunshine apology site (Supabase + GitHub Pages)
1. **Supabase**: create a free project at supabase.com.
2. **Admin account**: Authentication > Users > Add user (your email + strong password, tick auto-confirm). Copy that user's UUID. Then Authentication > Sign In / Providers > turn OFF "Allow new users to sign up".
3. **Database**: SQL Editor > paste `schema.sql`, replace `PASTE-YOUR-ADMIN-USER-UUID` with your UUID, Run. (RLS: anyone can insert, only you can read; 1000-char limits and 5/hour rate limit enforced in the database.)
4. **Config**: Project Settings > API. Put Project URL and the `anon public` key in `config.js`. Never use the `service_role` key anywhere.
5. **Deploy**: create a GitHub repo, upload all files, Settings > Pages > Deploy from branch `main` / root. Site: `https://USER.github.io/REPO/`, dashboard: `.../admin.html`.
6. **Phone**: open `.../admin.html`, log in, use "Add to Home screen".
7. **Test**: from another phone submit a response, then Refresh on your dashboard. Also confirm that a logged-out browser sees no data.
Replace: `config.js` (2 values), `schema.sql` (admin UUID).
