# Brio VANTAGE

Marketing site for Brio VANTAGE, an influencer-marketing studio for technology companies.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
npm start
```

## Environment

| Variable | Purpose |
| --- | --- |
| `ADMIN_EMAIL` | Email for `/admin`. Required. |
| `ADMIN_PASSWORD` | Password for `/admin`. Required. Not hashed in the database; it stays in the environment. |
| `DATABASE_URL` | Postgres connection string. When unset, local development uses an embedded Postgres database in `data/pglite`. |
| `DATABASE_URL_UNPOOLED` | Optional direct connection for migrations when `DATABASE_URL` is a pooler. |
| `NEXT_PUBLIC_SITE_URL` | Public origin for canonical URLs, the sitemap, and Open Graph. No trailing slash. If unset, production uses `https://briovantage.com` and development uses `http://localhost:3000`. |

Set the admin login in `.env.local` (gitignored). `.env.example` lists the names with empty values. Do not commit a real password.

```
ADMIN_EMAIL=the-email-you-will-type
ADMIN_PASSWORD=a-long-password-you-choose
```

If either value is missing, `/admin` explains that and will not accept a login.

## Outreach desk

Open [http://localhost:3000/admin](http://localhost:3000/admin). The header and footer do not link to it. Sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The session cookie is httpOnly and lasts 12 hours. Log out from the button on the desk.

Brand forms (`/brands`, and the brand choice on the home page) write only to the `brands` table. Creator forms (`/creators`, and the creator choice on the home page) write only to the `creators` table. The same email may submit again; each submission is its own row. The forms do not send email.

Migrations live in `migrations/`. `npm run build` applies them when `DATABASE_URL` is set. With no `DATABASE_URL`, the app applies the same files to `data/pglite` the first time it queries. `npm run db:migrate` runs the Postgres migration on its own.

### Status

Brands: `new`, `to_contact`, `contacted`, `replied`, `qualified`, `won`, `lost`.

Creators: `new`, `to_contact`, `contacted`, `replied`, `approved`, `rejected`.

`new` is the value stored when the form succeeds. `to_contact` means you intend to write to them and have not yet. `contacted` means you sent something. `replied` means they answered. Brand `qualified` / `won` / `lost` and creator `approved` / `rejected` are your later decisions. Notes and the last-contacted date are edited on the row. A status change, leaving the notes field, or Save writes immediately. Refresh the page and the values are still there.

Changing status, notes, or the date requires the admin session. A signed-out request is refused.

### Labeled test rows

Do not leave these in a database you use for real outreach. They are optional checks, not sample clients.

```sql
insert into brands (id, name, email, company, budget, goals, source)
values ('test-brand-delete-me', 'TEST brand — delete me', 'test-brand@example.com', 'TEST', 'Not sure yet', 'Labeled test row. Delete after you confirm the desk.', 'readme');

insert into creators (id, name, email, platform, audience_size, topics, source)
values ('test-creator-delete-me', 'TEST creator — delete me', 'test-creator@example.com', 'YouTube', 'Under 10,000', 'Labeled test row.', 'readme');
```

```sql
delete from brands where id = 'test-brand-delete-me';
delete from creators where id = 'test-creator-delete-me';
```

Run them with:

```bash
node scripts/test-rows.mjs insert
node scripts/test-rows.mjs delete
```

The script uses `DATABASE_URL` when it is set, and otherwise the local database in `data/pglite`. Start the app once before `insert` so the tables exist.

## Change the copy

| What | Where |
| --- | --- |
| Home sections | `components/home-sections.tsx` |
| Inquiry form, privacy line, success text | `components/lead-form.tsx` and `app/actions.ts` |
| Brand form | `app/brands/page.tsx` |
| Creator form | `app/creators/page.tsx` |
| Outreach desk | `app/admin/page.tsx` |
| About | `app/about/page.tsx` |
| Pricing | `app/pricing/page.tsx` |
| Blog notes | `lib/posts.ts` |
| Budget ranges, platforms, audience sizes | `lib/options.ts` (the form and the pricing page share this file) |
| Footer | `components/site-footer.tsx` |
| Privacy | `app/privacy/page.tsx` |
| Default SEO description | `lib/site.ts` and `app/layout.tsx` |

## Facts the site does not invent

- The site does not publish a contact email. The form does not send mail.
- The site does not publish a founder biography, a phone number, a postal address, or a registration number.
- Budget ranges are orientation for the first conversation. They are not prices.
- The site does not publish client logos, case-study results, or other numbers it does not have.

## Stack

Next.js App Router, TypeScript, Tailwind CSS. Headings use Instrument Serif, with Newsreader loaded behind it, then Georgia. Body text uses Outfit.
