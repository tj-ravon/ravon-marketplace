# RAVON MARKETPLACE — OWNER-APPROVED PRODUCT REQUIREMENTS

## 1. Product identity and market
- Brand spelling is exactly **RAVON**. Never write RRAVON.
- Initial market: Bokhtar, Tajikistan; expansion across Tajikistan.
- Scope: restaurants, cafes, fast food and general shops. Pharmacies, medicine sales and medicine ordering are excluded.
- Platforms: responsive web/PWA, Android and iOS.
- Currency shown to customers and partners: TJS (somoni) only.
- Default language: Tajik. Seller, Courier and Admin require Tajik, Russian and English. Customer target is at least 25 languages of recognized states; Arabic and Persian need RTL. A language must not be advertised as fully supported until its UI translations are complete.

## 2. Four independent applications
- Customer App, Seller/Partner App, Courier App and Admin App are separate role-specific applications/workspaces.
- Access must be checked on every protected route and enforced by database RLS/server-side operations, not merely hidden UI links.
- Customer role cannot open Seller, Courier or Admin panels. Seller accesses only their own store/products/orders. Courier accesses only assigned deliveries. Admin access is restricted to two explicitly authorized people; users cannot self-promote.
- Seller and Courier onboarding require Admin approval before the role is granted.

## 3. Technology and security
- HTML5, CSS3, vanilla JavaScript ES modules, Vite and PWA.
- Supabase Auth, PostgreSQL, Storage, Realtime, RLS and Edge Functions as needed.
- Only publishable Supabase keys may be used in public frontend code. Never expose service-role or secret keys.
- Inspect the existing schema before modifying it. Preserve existing tables and user/order/product data. Use safe, repeatable migrations. No DROP, DELETE or TRUNCATE without explicit owner approval.
- Enforce ownership and role boundaries through RLS and trusted app metadata/database role records. Do not authorize from user-editable metadata.
- Use server/database verification and integer minor units or NUMERIC for financial calculations.
- Audit admin decisions and financial movements.

## 4. Phone authentication
- Customer signup/login uses Tajikistan phone number in E.164 format (+992...) and a one-time SMS OTP.
- No user is authenticated until OTP verification succeeds.
- New verified users receive a profile and the default customer role.
- Phone auth must not be reported as live until the SMS provider is configured and a real +992 delivery/verification test passes.
- Protect OTP requests with rate limits and CAPTCHA; do not expose provider credentials in the browser.

## 5. Core business rules
- Customer: browse real active stores and published products, search/filter, cart, checkout, address/GPS consent, order history and profile.
- Seller: own-store/product/order management; Admin approves stores and published products.
- Courier: assigned tasks only; pickup/delivery state updates with auditable events.
- Admin: users, sellers, couriers, stores, orders, categories, banners, finance, complaints, moderation and audit trail.
- No fake catalog/order/payment values may be presented as live data.

## 6. Four role panels
- Customer: discover restaurants/cafes/fast food and shops, basket, checkout, order status, chat/call, ratings and complaints.
- Seller: onboarding, store profile, products, stock, incoming orders, reports and payout status.
- Courier: availability, assigned deliveries, route, customer contact via privacy-protected methods, delivery evidence and earnings.
- Admin: approvals, users/roles, operations, disputes, announcements, payments/refunds and audit records.

## Section 7 — Payments and fund protection (approved)
### 7.1 Automatic split
- Selected model: payment provider automatically splits the payment.
- From product subtotal: 93% seller share and 7% RAVON commission.
- Delivery fee is 10 TJS, charged separately and excluded from commission.
- Formulas: commission = subtotal × 0.07; seller share = subtotal × 0.93; customer total = subtotal + delivery fee.
- Do not launch live payments until the chosen provider supports split settlement, refunds and reconciliation in Tajikistan.

### 7.2 Seller payout availability
- Seller proceeds become available immediately after successful verified delivery, subject to provider/bank settlement capabilities and any mandatory settlement delay.
- Show pending, available, paid and reversed balances distinctly.

### 7.3 Customer cancellation policy (approved option C)
- Before seller acceptance: customer may cancel; full refund.
- After acceptance but before preparation: cancellation follows seller confirmation/rules.
- Once preparation begins: review cancellation reason and evidence.
- After courier pickup: Admin review required.
- After delivery: no ordinary cancellation; allow complaint/refund request and investigation.
- Seller/platform fault should receive a full refund where appropriate, including delivery fee where applicable.
- Prevent duplicate cancellation/refund requests and keep an audit trail.

### 7.4 Fund protection (approved)
- Keep funds pending until delivery proof is verified.
- Release seller proceeds only after verified delivery.
- Refunds/reversals use a controlled reserve or future seller balance adjustment; never silently rewrite ledger history.
- Use idempotency keys and immutable financial ledger entries.
- Log every payout, refund and override for Admin review.

## Section 8 — Delivery operations (approved)
### 8.2 Courier assignment: A
- Offer jobs automatically to the nearest eligible active and available courier.
- Courier can accept or decline; do not assign to unavailable couriers.

### 8.3 Customer tracking: C
- Customer sees order status and live courier location during active delivery, subject to device permission and privacy rules.

### 8.4 Courier decline: C
- Declined or timed-out tasks are offered to the next eligible courier and Admin is notified.
- Escalate to Admin if no courier accepts within the configured limit.

### 8.5 Ratings: C
- After completion, customer may rate seller and courier separately and leave a review.
- Reviews are limited to verified completed orders and are subject to moderation/reporting.

## Section 9 — Quality, disputes and proof (approved)
### 9.1 Complaints: C
- Capture and classify complaints; Admin reviews and decides disputed outcomes.

### 9.2 Repeated violations: C
- Warnings for violations; Admin may temporarily restrict or block a seller/courier for repeated or serious violations.
- Record reason, evidence, duration and appeal history.

### 9.3 Evidence: C
- Customers may submit text, photos and video with file size/type limits, moderation and retention rules.

### Delivery proof — photo + GPS + one-time 4-digit customer code
- Courier must capture a fresh order-specific delivery photo.
- Record server timestamp and GPS coordinates plus accuracy.
- Customer receives a unique one-time 4-digit code for the order; courier enters it after handover.
- Require photo, GPS and correct OTP before marking the order delivered and releasing seller funds.
- If proof cannot be captured or customer cannot provide the code, create an Admin-reviewed exception. Never silently bypass verification.
- Restrict access to evidence and exact location to order participants and authorized Admins; define retention before launch.

## Section 10 — Notifications and communications (approved)
### 10.1 Notifications: B
- In-app plus push notifications for order lifecycle, courier assignment/arrival, cancellations/refunds, messages and account events.
- SMS is not the default notification channel due to cost; OTP delivery is a separate mandatory SMS integration.

### 10.2 Chat and calls
- Customer can chat and call seller/courier for their order.
- Prefer masked/relay calls; do not expose personal phone numbers unnecessarily.
- Admin access to conversations is limited, audited and used for support/disputes.
- Do not label chat/calls/push as live until real providers and end-to-end tests pass.

### 10.3 Admin announcements: C
- Admin can send announcements to all users, role groups or an individual user.
- Support preview, scheduling, delivery status and audit history.

## 11. Not yet approved
- Promotions, promo codes, automatic discounts, loyalty points and referral rewards are not approved. Do not enable until owner confirms.

## Current delivery status
- A role-specific UI foundation and route-level role check exist on the production source branch.
- The stylesheet import and auth UX have been corrected in source; automated syntax/build checks must pass before production release.
- Phone OTP is currently blocked because Supabase Auth logs report `phone_provider_disabled`. A real SMS provider must be configured and verified for +992 numbers.
- This is not yet a production-complete marketplace. Live checkout/payments, provider split, OTP SMS delivery, seller onboarding approval, full staff/admin workflows, 25-language translations, courier photo/GPS/4-digit OTP proof, chat/call relay, push, refunds and end-to-end security tests remain implementation/verification work.
