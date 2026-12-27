# RAVON — CONTRIBUTOR AND AGENT RULES

- Brand must be exactly RAVON. Do not use RRAVON.
- Market: Bokhtar first, then Tajikistan-wide.
- Include restaurants, cafes, fast food and general shops only; exclude pharmacies and medicine ordering.
- TJS/somoni only. Tajik default; staff apps Tajik/Russian/English; customer target at least 25 recognized-state languages with Arabic/Persian RTL.
- Four distinct role apps: Customer, Seller, Courier, Admin. Enforce route access and server/database permissions. Customer must not access staff apps. Seller sees own store/data only; courier sees assigned tasks only. Admin limited to two explicitly authorized accounts. Never self-assign privileged roles.
- Seller/Courier onboarding needs Admin approval.
- Phone auth uses +992 E.164 and SMS OTP. Never claim working until a real SMS provider is configured and tested. Never bypass OTP verification.
- Payments: automatic provider split 93% seller / 7% RAVON from product subtotal; delivery fee 10 TJS separate; seller funds available after verified delivery subject to provider settlement.
- Delivery proof requires photo + GPS/time + one-time 4-digit customer code before delivery completion or seller fund release.
- Customer cancellation follows status-based policy; complaints/refunds reviewed according to approved Section 7.
- Notifications B (in-app + push); chat and calls both required with privacy-protected/masked calls; Admin announcements C.
- Preserve existing Supabase schema/data. Inspect before changes. Use repeatable non-destructive migrations. Never DROP/DELETE/TRUNCATE without explicit approval.
- RLS must protect every exposed table. Never use user-editable metadata for authorization. Never expose service-role/secret keys.
- No fake data or simulated controls presented as production features.
- Do not claim production completion without build, security and end-to-end tests.
- Promotions/discounts/loyalty/referrals are not approved yet.
