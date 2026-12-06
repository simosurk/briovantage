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
| `ADMIN_PASSWORD` | Password for `/admin`. |
| `NEXT_PUBLIC_SITE_URL` | Public origin for canonical URLs, the sitemap, and Open Graph. No trailing slash. If unset, production uses `https://briovantage.com` and development uses `http://localhost:3000`. |

Development default, also in `.env.example`:

```
ADMIN_PASSWORD=vantage-dev
```

That value is for local development only. Change it before anyone else can reach the server. `.env.local` is gitignored. Do not commit a real password.

If `ADMIN_PASSWORD` is unset, `/admin` explains that and will not accept a login.

## Inquiries

The forms on `/brands` and `/creators` store submissions in `data/leads.json`. That file is gitignored. It is a JSON list on this machine, not a CRM, and the forms do not send email.

`/admin` lists those notes after the password check. The session cookie is httpOnly and lasts 12 hours.

The file store assumes one server process. A rename keeps a write from landing half-finished; two separate servers writing the same file can still race.

A second note from the same email within a minute is refused. A hidden field is ignored if a bot fills it, and nothing is stored.

## Change the copy

| What | Where |
| --- | --- |
| Home sections | `components/home-sections.tsx` |
| Brand page | `app/brands/page.tsx` |
| Creator page | `app/creators/page.tsx` |
| Inquiry forms, privacy line, success text | `components/lead-form.tsx` and `app/actions.ts` |
| About | `app/about/page.tsx` |
| Blog notes | `lib/posts.ts` |
| Budget ranges, platforms, audience sizes | `lib/options.ts` (the inquiry form reads this file) |
| Footer | `components/site-footer.tsx` |
| Privacy | `app/privacy/page.tsx` |
| Default SEO description | `lib/site.ts` and `app/layout.tsx` |

## Facts the site does not invent

- The site does not publish a contact email. The forms do not send mail.
- The site does not publish a founder biography, a phone number, a postal address, or a registration number. The photograph on the about page is a scene, not a portrait of a named person.
- There is no pricing page and no rate card. The brand form still asks for a budget range as orientation for the first conversation. The budget is scoped after discovery.
- The site does not publish client logos, case-study results, follower totals, or other numbers it does not have.

## Stack

Next.js App Router, TypeScript, Tailwind CSS. Headings use Instrument Serif, with Newsreader loaded behind it, then Georgia. Body text uses Outfit.
