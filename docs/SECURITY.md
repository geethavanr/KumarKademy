# Security check (2 Jan 2027)

Accounts are still off (the keys in `src/accounts.js` are empty), so there is no login, database or stored password yet.

| # | Item | State |
| - | - | - |
| 1 | Lock the admin page | Not locked. Admin in the role menu is a device-only preview behind a multiplication question. Real admin comes from the `admins` table once accounts are on. |
| 2 | Proper login | Built (Google or email link), waiting for keys. |
| 3 | Stop bots | Cloudflare Turnstile built for the email link, waiting for its key. Check Supabase rate limits at setup. |
| 4 | Hide API keys | None in the code. Only Supabase public values will ever go there. |
| 5 | Passwords off GitHub | Nothing found in the history. |
| 6 | Hash passwords | The site stores no passwords. |
| 7 | HTTPS | Every outside file is loaded over HTTPS; GitHub Pages serves HTTPS. |
| 8 | Bad input | Team and friend codes are strictly checked; names from the database are escaped; saved progress is now cleaned before use. |
| 9 | Own data only | Row level security; `supabase/test.sql` passes on Postgres 16. |
| 10 | Lock down database | Same rules; signed-out visitors get no table access. |
| 11 | Daily backup | To do when accounts go on: Supabase's free plan has none. |
| 12 | Old packages | supabase-js updated 2.45.4 to 2.121.0, with an integrity fingerprint. Not yet tried against a real project. |
| 13 | Unused code | Older grade 8 art tools (`make.py`, `sprites.py`, `creator.html`) and branch `parked-neon-street`. Not deleted; waiting for his yes. |
| 14 | Full check | This was a code review and the tests above, not a penetration test. The live site was not probed. |
