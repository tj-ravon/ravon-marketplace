# RAVON Marketplace 2.0

RAVON is a multi-vendor marketplace ecosystem with four distinct application workspaces:

- **Customer** — product discovery, product listing, basket starter and account access.
- **Seller / Partner** — store creation request, product drafts and catalogue overview.
- **Admin** — platform overview, store/product/order visibility and moderation foundation.
- **Courier** — assigned delivery visibility and status updates.

## Product baseline

- Default language: Tajik (tg); supported interface languages: Russian and English.
- Primary currency: TJS. Database money fields use diram (100 diram = 1 TJS).
- Platform commission target: 7%; must be calculated and enforced in trusted backend checkout logic.
- Standard delivery fee target: 10 TJS; final amount must be confirmed before checkout.

## Stack

Vanilla JavaScript, CSS, Vite, PWA and Supabase (Auth, PostgreSQL, Storage, Realtime). Database schema is stored under `supabase/migrations`. Row Level Security is enabled on all application tables.

## Local development

1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`; the project URL and publishable key are preconfigured in the browser client as public credentials and can be overridden with environment variables.
4. Run `npm run dev`.
5. Run `npm run check` and `npm run build`.

## Current implementation

- Responsive premium landing page and four distinct workspace routes.
- Tajik, Russian and English language selection.
- Supabase browser client uses only a publishable key; no service-role secret is included.
- Phone + SMS OTP flow is wired to Supabase Auth. SMS delivery requires the phone provider and an SMS provider to be enabled/configured in Supabase Auth settings.
- Customer workspace reads published catalogue data; seller workspace supports pending store requests and draft product creation; admin workspace reads platform summaries; courier workspace reads assigned deliveries and can update delivery status when authorized.
- The checkout/payment flow is intentionally not enabled. Orders, payment confirmation, refunds, commission calculation and privileged transitions must be implemented as trusted server-side operations before real transactions.
- Seller, courier and admin permissions must be granted by a trusted administrative process. A user cannot grant themselves privileged roles from the client.

## Security

- Never place Supabase secret/service-role keys in browser code.
- Never commit real environment files.
- RLS is mandatory; frontend visibility is not authorization.
- Never trust a role supplied by a browser client.
- Keep security-definer functions out of exposed schemas and grant the minimum required permissions.
- Do not claim a workflow is complete until it has been implemented and tested.

## Quality checks

```bash
npm install
npm run check
npm run build
npm run preview
```

A successful frontend build does not certify backend workflows, SMS delivery, payments, security policy coverage or mobile-store readiness.
