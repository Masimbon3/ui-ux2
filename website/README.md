# Tai Consultation — Official Website

Next.js 14 (pages router) + Tailwind CSS site for Tai Consultation (Pty) Ltd.
All pages are statically generated; the only server function is the contact
form handler at `pages/api/contact.js`.

## Develop

```bash
npm install
npm run dev
```

## Deploy (Vercel)

Set the project root to `website/`. Configure environment variables for the
contact form:

- `RESEND_API_KEY` — API key from resend.com
- `CONTACT_FROM` — verified sender address (defaults to `website@taiconsultation.co.za`)

Submissions are routed to `info@taiconsultation.co.za`.

## Logo

`public/logo.png` is currently a generated placeholder matching the brand
spec (cyan curly braces flanking a bold T). Replace it with the official
logo file — same path, no code changes required.
