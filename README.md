# Islah Foundation website

A responsive, accessible Next.js public website for Islah Foundation. All programme status labels and legal claims should be reviewed by an authorized trustee before launch.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

## Website forms and newsletter

Public forms submit to the server-side `/api/forms` route. The route validates submissions, rate-limits repeated requests, sends applications and inquiries to the Foundation through Resend, and creates Resend contacts for newsletter subscriptions.

Add these values to `.env.local` for local development and to the hosting provider's environment-variable settings for production:

```dotenv
RESEND_API_KEY=re_xxxxxxxxx
FORM_FROM_EMAIL=Islah Foundation Website <forms@islahfoundation.in>
FORM_TO_EMAIL=islahfoundation.ngo@gmail.com
RESEND_NEWSLETTER_SEGMENT_ID=
```

Create the API key in the Resend dashboard and verify the domain used by `FORM_FROM_EMAIL` before enabling production submissions. `RESEND_NEWSLETTER_SEGMENT_ID` is optional. Never prefix the API key with `NEXT_PUBLIC_` or commit `.env.local`.

## Content and photos

Homepage content is in `src/app/page.tsx`. Replace the code-native image placeholders only with consent-cleared, optimized WebP/AVIF photographs from genuine activities. Never add unverified statistics, testimonials, partners, approvals, or beneficiary identities.

## Production setup

Before launch, review contact channels and domain metadata, add a durable distributed rate limiter or CAPTCHA if submission volume requires it, and complete privacy/safeguarding reviews. Confirm donation banking, accounting and legal disclosures with an authorized trustee. Publish downloadable reports only after approval and redaction review.
