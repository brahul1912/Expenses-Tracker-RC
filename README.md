# Expenso

A private, multi-account expense and fuel tracker. Each account owns its transactions, vehicle and fuel records. Admins can invite and manage accounts, but RLS deliberately prevents them from viewing members’ financial records.

## Local setup

1. Install Node.js LTS and npm.
2. Copy `.env.example` to `.env.local`.
3. Fill the Vite Supabase URL and anon key. For local admin actions, also fill the server-only Supabase URL and secret key plus the configured administrator email. Never use the secret key in a `VITE_` variable.
4. Run the SQL in `supabase/migrations/0001_private_expenses.sql` in the Supabase SQL editor.
5. Install dependencies and start Vite:

   ```sh
   npm install
   npm run dev
   ```

The browser client uses only the public anon key. The server endpoint under `api/admin/users.js` uses the secret key to invite members and send password reset links. Vite exposes the same endpoint locally through its development middleware.

## First administrator

Set `INITIAL_ADMIN_EMAIL` and `VITE_INITIAL_ADMIN_EMAIL` to the administrator email. Create that account in Supabase Auth or send an invitation from the Supabase dashboard. After that address signs in, the server endpoint promotes it only if no administrator exists. The administrator sets a password through the email invitation/reset flow; passwords are never stored in source code. The admin vehicle’s initial model is Yamaha Ray ZR Street Rally.

## Vercel environment variables

Add these in the Vercel project settings after connecting the Supabase project:

| Variable | Exposure | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Browser | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Browser | Public key, constrained by RLS |
| `VITE_INITIAL_ADMIN_EMAIL` | Browser | Email hint for one-time admin bootstrap |
| `SUPABASE_URL` | Server only | Supabase project URL |
| `SUPABASE_SECRET_KEY` | Server only | Protected admin operations |
| `INITIAL_ADMIN_EMAIL` | Server only | Email allowed to claim initial admin role |

Do not push `.env.local`. The public database migration enables row-level security on each personal data table. It permits an admin to read profiles for account management, but never gives an admin policy access to expenses, vehicles or fuel logs. Profile role updates are not granted to browser clients.

## Current app areas

- Overview with monthly income, spending, remaining balance, category breakdown and recent activity
- Income and expense entry, search, deletion, month selection and Excel workbook export
- Personal profile with a draggable square crop, circular avatar, and editable vehicle name/model
- Personal fuel log
- Admin invitations, account pause/reactivation and password reset links

The detailed original feature/source brief is in `MD Files/expense-tracker-full-code.md`; it remains reference material and is not imported as executable code.
