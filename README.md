# Serio Social — website

Next.js 14 (App Router) + TypeScript + Tailwind. Five pieces: home, services, about, blog, and contact, sharing one nav/footer. Coral / teal / blush palette pulled from your logo, real logo mark wired in, embedded lead form posting to Formspree with a Cal.com redirect.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` / `npm start` for production.

## The two things to edit before launch

Open `lib/config.ts`:

1. **`formspreeEndpoint`** — the embedded form (homepage, `/#audit`, and the Contact page at `/contact#audit`) posts directly to this URL.
   - Go to [formspree.io](https://formspree.io), create a free account, and create a new form.
   - Copy the endpoint it gives you — looks like `https://formspree.io/f/xxxxabcd` — and paste it in as `formspreeEndpoint`.
   - In Formspree's dashboard, confirm the destination email where submissions should land.

2. **`calUrl`** — your Cal.com booking link (e.g. `https://cal.com/serio-social/audit`). The moment someone submits the form successfully, they're redirected here automatically — no extra config needed on Cal.com's side, it's handled in `components/IntakeForm.tsx`.

While you're in `lib/config.ts` you can also update the three emails, phone number, and the Zyrohouse link.

## The form itself

`components/IntakeForm.tsx` is a real embedded form (name, business name, email, phone, website, and a short message field) — not a link out to a third-party page. It's rendered twice: once on the homepage (`#audit`) and once on `/contact`, so a visitor never has to leave the site to reach it. It submits via `fetch` to Formspree, shows a "Got it" confirmation, then sends the visitor to `calUrl` after about a second.

It includes a hidden honeypot field (`_gotcha`) for basic spam filtering — Formspree recognizes and ignores submissions where that field is filled in by a bot.

## Pages

- `app/page.tsx` — home: hero, services preview, "who we help", process, blog preview, about teaser, FAQ, embedded audit form.
- `app/services/page.tsx` — full breakdown of all six services (edit copy in `lib/services.ts`, shared with the homepage preview cards).
- `app/about/page.tsx` — company story, Krishna's and Kaneeshka's bios (edit the `TEAM` array), and the Zyrohouse sister-company callout.
- `app/blog/page.tsx` + `app/blog/[slug]/page.tsx` — blog listing and post template. Post content lives in `lib/blog.ts` — add a new object to `BLOG_POSTS` and a page is generated automatically at `/blog/your-slug`.
- `app/contact/page.tsx` — three routed emails (general, director, sales), phone, and the embedded form.

## About the logo

Your uploaded mark is in the project as two files:

- `public/logo.png` — the full lockup (medallion + "SERIO SOCIAL" wordmark), used where there's room to show it large.
- `public/logo-mark.png` — a cropped, icon-only version of just the medallion (auto-generated from your upload), used small in the nav and footer next to the text wordmark so it doesn't get illegibly tiny.

`components/Logo.tsx` renders either one via a `variant` prop (`"mark"` default, or `"full"`). If you get an updated or higher-res export later, just replace these two files — no code changes needed.

## Structure

```
app/
  layout.tsx           shared shell: fonts, <Nav>, <Footer>
  page.tsx              home
  services/page.tsx     services
  about/page.tsx        about (team + company story + Zyrohouse)
  contact/page.tsx      contact (routed emails + embedded form)
  blog/page.tsx         blog listing
  blog/[slug]/page.tsx  blog post template
  globals.css
components/
  Nav.tsx
  Footer.tsx
  Logo.tsx              wraps the real logo files
  HeroArt.tsx            original SVG hero illustration
  BlobField.tsx           soft background gradient blobs used across sections
  FaqAccordion.tsx
  IntakeForm.tsx          embedded form → Formspree → redirects to Cal.com
lib/
  config.ts             site-wide settings — Formspree endpoint, Cal.com link, emails, phone, Zyrohouse link
  services.ts            service copy + accent color, shared by home + services page
  blog.ts                 blog post content
```
