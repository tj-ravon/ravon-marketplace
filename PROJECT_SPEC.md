# RAVON MARKETPLACE — PRODUCT SPECIFICATION

## Product and scope
- Brand spelling is exactly **RAVON**.
- Initial market: Bokhtar, Tajikistan; expansion across Tajikistan.
- Product types: restaurants, cafes, fast food and general shops. Pharmacy and medicine ordering are excluded.
- Platforms: responsive web, installable PWA, Android and iOS delivery targets.
- Currency displayed to customers and partners: TJS (somoni) only.
- Default language: Tajik. Russian and English are required for the staff panels. The customer application is planned for at least 25 recognized-state languages, with RTL support for Arabic and Persian. Translation packs must be complete before a language is advertised as fully supported.

## Four separate applications
1. Customer App
2. Seller / Partner App
3. Courier App
4. Admin App

Each application must have a distinct role boundary and its own navigation/workspace. Users must not gain access to another app by changing a URL. Enforce permissions server-side with Supabase Auth, trusted role claims/app metadata, database RLS and protected server operations. Seller users may access only their own store, products and orders. Couriers may access only assigned deliveries. Admin access is limited to two explicitly authorized administrators; users cannot promote themselves.

## Technology and security
- Frontend: HTML5, CSS3, vanilla JavaScript ES modules, responsive PWA.
- Backend: Supabase Auth, PostgreSQL, Storage, Realtime and Edge Functions when required.
- Use publishable keys only in browser code. Never expose service-role or secret keys.
- Inspect the existing database before schema changes. Preserve existing tables, users, orders, products and data. Use safe repeatable migrations; do not DROP, DELETE or TRUNCATE existing data without explicit approval.
- All financial calculations and sensitive state transitions must be verified server-side using PostgreSQL NUMERIC/DECIMAL.
- Audit administrator actions and all payment/refund ledger movements.

## Section 7 — Payments and financial rules (approved)
### 7.1 Provider split
- Selected model: provider-based automatic split payment.
- Product subtotal split: 93% seller share, 7% RAVON platform commission.
- Standard delivery fee: 10 TJS, accounted for separately and excluded from the commission base.
- Formula: commission = product subtotal × 0.07; seller share = product subtotal × 0.93; customer total = product subtotal + delivery fee.
- Do not activate live payments until the selected provider contractually and technically supports the required split, settlement, refunds and reconciliation in Tajikistan.

### 7.2 Seller availability
- Seller proceeds become available immediately after successful delivery confirmation, subject to provider/bank settlement capabilities and any mandatory settlement delay.
- UI must distinguish pending, available, paid and reversed balances.

### 7.3 Cancellation policy (selected C)
- Apply automatic cancellation/refund rules based on order status, with Admin override for exceptions and disputes.
- Before seller acceptance: allow cancellation and full refund.
- After acceptance but before preparation: cancellation subject to seller confirmation/rules.
- After preparation begins: route to review according to reason and evidence.
- After courier pickup: Admin review required.
- After delivery: no ordinary cancellation; allow complaint/refund request and investigation.
- Seller fault or platform fault should trigger a full customer refund where appropriate, including delivery fee when applicable.

### 7.4 Fund protection (approved)
- Keep payment pending until delivery is verified.
- Release seller proceeds only after successful delivery confirmation.
- Later approved refunds must be handled through a controlled reserve or future seller balance adjustment, never by silently changing historical ledger rows.
- Prevent duplicate captures, payouts and refunds with idempotency keys and immutable ledger records.
- Log every financial action in Admin Panel.

## Section 8 — Order operations (approved)
### 8.2 Courier assignment: A
- System offers each delivery to the nearest eligible, active, available courier using distance and availability.
- Courier may accept or decline. Do not dispatch to unavailable couriers.

### 8.3 Customer tracking: C
- Customer sees order status and live courier location during an active delivery, subject to location permission and privacy controls.

### 8.4 Courier decline: C
- If a courier declines or times out, automatically offer the job to another eligible courier and notify Admin.
- Escalate to Admin if no courier accepts within configured limits.

### 8.5 Ratings: C
- After a completed order, customer may separately rate seller and courier and leave a written review.
- Restrict reviews to verified completed orders; provide moderation and abuse reporting.

## Section 9 — Quality, complaints and delivery proof (approved)
### 9.1 Complaints: C
- System captures and classifies complaints; Admin reviews and decides disputed outcomes.

### 9.2 Repeated violations: C
- Issue warnings for violations. Admin may temporarily restrict or block sellers/couriers after repeated or serious violations. Record reason, evidence, duration and appeal history.

### 9.3 Evidence: C
- Customer can submit text, photos and video, subject to file type, size, retention and moderation limits.

### Delivery verification — photo + GPS + one-time 4-digit OTP (approved)
- Courier must capture a new proof-of-delivery photo for the specific order.
- Record server timestamp and courier GPS coordinates/accuracy with the proof.
- Customer receives a unique one-time 4-digit code for that order; courier enters it after handing over the order.
- Require all three checks (photo, GPS and correct OTP) before marking delivered and releasing seller funds.
- Store proof securely with order-level access controls; prevent courier replacement/deletion after submission and retain an audit trail.
- If customer cannot provide the code or GPS/photo capture fails, do not silently bypass checks: create an exception case for Admin review and record the reason.
- Do not expose proof photos or exact location to unrelated users. Define retention and privacy policy before launch.

## Section 10 — Notifications and communication (approved)
### 10.1 Notifications: B
- In-app notifications plus push notifications for order lifecycle, courier assignment/arrival, cancellations/refunds, messages and important account events.
- SMS is not selected as the default notification channel because it adds cost; OTP delivery method must be separately verified with the chosen provider.

### 10.2 Chat and calls
- Customer must be able to chat and call the seller and courier for an order, where permitted.
- Prefer masked/relay calling so personal phone numbers are not exposed. Admin access to conversations must be limited, audited and used for support/disputes only.
- Real-time chat, call relay and push delivery require provider/backend integration; do not show them as live until tested.

### 10.3 Admin announcements: C
- Admin can send announcements to all users, all customers, sellers, couriers, selected groups or a specific user.
- Support preview, scheduling, delivery status and audit history.

## Section 11 — Promotions and loyalty
- Not decided yet. Do not enable promo codes, automatic discounts, loyalty points or referral rewards until the owner confirms the choices.

## Current implementation status
- The public website currently contains a front-end interface preview with four role-specific workspace previews and demo/sample values.
- The preview is not a live marketplace and is not connected to Supabase, a payment provider, live GPS, real OTP delivery, push notification, chat or phone relay.
- Never label demo values or simulated controls as live production functionality.
- Production launch requires backend implementation, database/RLS review, provider integrations, security tests, accessibility checks, mobile testing and end-to-end acceptance tests.
