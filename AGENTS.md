# RAVON MARKETPLACE — AGENT INSTRUCTIONS

## Product identity
- Brand spelling must be exactly `RAVON`; never write `RRAVON`.
- Initial market: Bokhtar, Tajikistan; planned expansion across Tajikistan.
- Product scope: restaurants, cafes, fast food and general shops.
- Exclude pharmacies, medicine sales and medicine ordering.
- Customer-facing currency: TJS (somoni) only.
- Default language: Tajik. Staff applications require Tajik, Russian and English. Customer app target: at least 25 recognized-state languages; Arabic and Persian require RTL. Do not claim an incomplete translation pack is fully supported.

## Four separate applications
1. Customer App
2. Seller / Partner App
3. Courier App
4. Admin App

Keep each application's UI identity distinct. Enforce access on the server, not only by hiding links or checking the URL. Sellers access only their own stores/products/orders; couriers access only assigned deliveries. Admin is restricted to two owner-authorized accounts. Never allow self-promotion.

## Technology
- HTML5, CSS3, vanilla JavaScript ES modules and PWA.
- Supabase Auth, PostgreSQL, Storage, Realtime, RLS and Edge Functions as required.
- Never expose service-role or secret keys in browser code.

## Financial rules — approved
- Provider-based automatic split: 93% seller / 7% RAVON from product subtotal.
- Delivery fee: 10 TJS, separate and excluded from commission.
- Seller funds become available after verified successful delivery, subject to provider/bank settlement capabilities.
- Payment remains pending until delivery proof is accepted.
- Refunds, reversals and seller balance adjustments must be idempotent, auditable and handled through a controlled reserve or future balance.
- Never activate a live payment integration until the provider supports the required split, settlement, refund and reconciliation flow in Tajikistan.

## Orders, delivery and trust — approved
- Nearest eligible active courier receives an automatic offer.
- Declines/timeouts trigger reassignment to another courier and notify Admin; escalate if none accepts.
- Customer sees order status and live courier location during active delivery, subject to permissions.
- Delivery completion requires order-specific photo, GPS/time evidence and one-time 4-digit customer OTP.
- If any proof step fails, create an Admin-reviewed exception; do not silently bypass verification.
- Only customers with completed orders can rate seller and courier separately.
- Complaints support text, photos and video with file limits; system classifies, Admin decides disputes.
- Repeated violations can trigger warnings and Admin-imposed temporary restrictions/blocks.

## Communications — approved
- In-app notifications plus push notifications.
- Customer can chat and call seller/courier for an order. Prefer masked calling; protect personal numbers.
- Admin can send announcements to all users, selected role groups or individual users.
- Treat chat, call relay, push and OTP as unavailable until real providers/backend integrations are tested.

## Development safety
1. Inspect existing project and database before changes.
2. Never delete existing project files or data without explicit approval.
3. Do not invent working backend behavior or use fake production data.
4. Use repeatable, non-destructive database migrations; preserve existing tables and records.
5. Apply RLS to exposed tables and test each role's access.
6. Test important functionality and document each major change.
7. Clearly label any static UI preview and sample data as demo-only.
8. Do not report a feature complete until implemented and tested.

## Pending decisions
- Promotions, promo codes, automatic discounts, loyalty points and referral rewards are not approved yet. Do not enable them until the owner decides.
