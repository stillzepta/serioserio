# Serio Social — Website

The official Serio Social website, built with Next.js, React and TypeScript.

Serio Social connects technology, creativity, marketing and intelligent automation to help businesses across industries grow.

## Technology Stack

- Next.js 16.5.0 — App Router
- React 19.3.1
- TypeScript
- Tailwind CSS 3.4.19
- Lucide React
- ESLint 9

## Getting Started

### Requirements

- Node.js compatible with the installed Next.js version
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

There are currently no dedicated `test` or `typecheck` scripts in `package.json`.

## Website Structure

The public website uses the Next.js App Router and a shared navigation and footer.

### Main routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage and service ecosystem |
| `/services` | Services overview |
| `/services/[slug]` | Individual service pages |
| `/about` | Company information |
| `/blog` | Insights and articles |
| `/blog/[slug]` | Individual articles |
| `/contact` | Business enquiries |
| `/tap` | NFC demonstration experience |
| `/privacy-policy` | Privacy policy, subject to publication approval |
| `/terms-conditions` | Terms & Conditions, subject to publication approval |
| `/refund-cancellation` | Refund & Cancellation Policy, subject to publication approval |

### Main directories

```text
app/
  (site)/
    page.tsx
    layout.tsx
    about/
    blog/
    contact/
    services/
    privacy-policy/
    terms-conditions/
    refund-cancellation/
  robots.ts
  sitemap.ts

components/
  home/
  journal/
  pages/
    legal-document.module.css
  services/
  Nav.tsx
  Footer.tsx
  Logo.tsx
  IntakeForm.tsx

lib/
  config.ts
  blog.ts
  services.ts
  seo.tsx
  privacy-policy.ts
  terms-conditions.ts
  refund-cancellation.ts
```

## Configuration

Site-wide information is maintained in:

```text
lib/config.ts
```

This includes:

- Brand name and messaging
- Formspree endpoint
- Cal.com booking URL
- General and office email addresses
- Phone and WhatsApp contact details
- Sister-company information

### Enquiry forms

The website uses Formspree for enquiry submissions.

The configured endpoint is stored in `SITE.formspreeEndpoint`.

Before launch, verify the Formspree account, submission destination, notification settings and actual form behaviour.

### Booking

The configured Cal.com URL is stored in `SITE.calUrl`.

Verify the intended booking experience before documenting or promising automatic redirection.

### Contact information

Update the shared `SITE` configuration rather than duplicating contact details across components.

## Privacy Policy

The privacy policy has an approval gate.

The environment variable:

```text
SERIO_PRIVACY_POLICY_APPROVED=true
```

enables publication in production.

Without approval, the production route is unavailable. Development environments can preview the draft.

Do not enable this setting until the policy has been reviewed and approved by the company.

Terms & Conditions publication requires company approval and confirmed publication details:

```text
SERIO_TERMS_CONDITIONS_APPROVED=true
SERIO_TERMS_LAST_UPDATED=YYYY-MM-DD
SERIO_LEGAL_ENTITY_NAME=Confirmed legal entity name
SERIO_BUSINESS_ADDRESS=Confirmed business address
```

The route remains unavailable in production until all four values are set. Confirm the legal
wording, the publication date and company details before enabling it.

The Refund & Cancellation Policy draft is dated 20 December 2026. Production publication requires
`SERIO_REFUND_POLICY_APPROVED=true`. `SERIO_REFUND_POLICY_LAST_UPDATED` can override the date:

```text
SERIO_REFUND_POLICY_LAST_UPDATED=YYYY-MM-DD
```

The route remains unavailable in production until approval is enabled. Development environments
can preview the draft. Do not set the approval variable until the policy is approved for publication.

## SEO

SEO functionality is maintained through:

- `lib/seo.tsx` — metadata and structured-data helpers
- `app/robots.ts` — robots configuration
- `app/sitemap.ts` — sitemap generation
- Page-level metadata and canonical URLs
- JSON-LD structured data where applicable

The production site origin is configured in `lib/seo.tsx`.

Review metadata, canonical URLs, sitemap entries and indexing behaviour before launch.

## Visual Assets

Local visual assets are maintained under:

```text
public/images/serio/
```

Asset provenance and design notes are documented in:

```text
docs/visual-asset-inventory.md
```

The website uses locally hosted imagery and original illustrative UI compositions.

Illustrative service visuals should not be presented as actual client projects or verified performance results.

## Additional Documentation

```text
docs/
  privacy-policy-draft.md
  visual-asset-inventory.md
```

These documents contain the privacy-policy review draft and visual asset provenance.

## Deployment Checklist

Before production deployment:

- Confirm production domain and hosting configuration.
- Verify Formspree submissions and notification delivery.
- Verify the Cal.com booking experience.
- Confirm email, phone and WhatsApp contact details.
- Obtain approval for the privacy, Terms & Conditions and Refund & Cancellation policies; confirm required publication details before enabling their gates.
- Verify sitemap and robots behaviour.
- Run `npm run lint`.
- Run `npm run build`.
- Review desktop and mobile layouts.
- Test primary navigation and enquiry flows.
- Confirm all public content and business claims with the company.

## Project Ownership

Serio Social website development and maintenance are managed by the Serio Social engineering team.

For business enquiries, use the contact information displayed on the official website.
