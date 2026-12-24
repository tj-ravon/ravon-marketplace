# RAVON Marketplace 2.0

RAVON is a multi-vendor marketplace ecosystem with four distinct applications:

- **Customer** — product discovery, cart, orders and delivery tracking.
- **Seller / Partner** — store, catalogue, inventory and order operations.
- **Admin** — platform governance, moderation and operational oversight.
- **Courier** — assigned deliveries and delivery status updates.

## Product baseline

- Default language: Tajik (tg); planned languages: Russian and English.
- Primary currency: TJS.
- Platform commission target: 7% (must be confirmed and enforced in trusted backend logic).
- Standard delivery fee target: 10 TJS (must be confirmed before checkout implementation).

## Stack

Vanilla JavaScript, CSS, Vite, PWA and Supabase (Auth, PostgreSQL, Storage, Realtime). Database changes must be versioned as SQL migrations. Supabase Row Level Security is mandatory for user-owned and role-scoped data.

## Local development

1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill the new Supabase project URL and publishable key when available.
4. Run `npm run dev`.
5. Run `npm run check` and `npm run build`.

The current foundation deliberately does not simulate login, checkout, orders, delivery, analytics or admin actions. Those features become enabled only after real backend contracts and policies are implemented and tested.

## Security

- Never place Supabase secret/service-role keys in browser code.
- Never commit real environment files.
- Frontend visibility is not authorization; enforce roles and access using trusted server-side checks and RLS.
- Never trust a role supplied by a browser client.
- Do not claim a workflow is complete until it has been implemented and tested.

## Project documents

See [AGENTS.md](./AGENTS.md), [PROJECT_SPEC.md](./PROJECT_SPEC.md) and [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).


## Current foundation status

- Responsive landing page with four dedicated application entry points.
- Tajik, Russian and English interface language switcher; the selection is remembered in the browser.
- No simulated authentication, checkout, payment or order data is presented as live functionality.
- GitHub Actions checks JavaScript syntax and creates a Vite production build on pushes to the foundation branch and pull requests targeting main.

## Quality checks

Run locally with Node.js 22:

```bash
npm install
npm run check
npm run build
npm run preview
```

A successful build verifies the frontend bundle only; it does not certify backend, payment, security-policy or mobile-store readiness.
