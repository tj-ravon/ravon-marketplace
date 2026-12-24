# Supabase database setup

This folder contains versioned SQL migrations for the RAVON backend.

## Apply the initial migration

1. Create a new Supabase project for RAVON.
2. Review `migrations/202612240001_initial_schema.sql` with a database engineer.
3. Apply it to the new project using the Supabase CLI or SQL Editor.
4. Run the RLS tests before connecting any client application.
5. Create the first administrator through a trusted, one-time administrative procedure. Never add an admin role from browser code.

## Important implementation boundaries

- The migration creates the initial marketplace entities and Row Level Security policies.
- It does not implement checkout, payment provider callbacks, refunds, order creation, commission calculation, courier state transitions or notification delivery.
- Orders and order items intentionally have no direct client insert policy. Implement checkout as a validated server-side RPC or Edge Function with stock locking, server-calculated totals, idempotency and immutable price snapshots.
- The standard delivery fee is currently represented as 1,000 diram (10 TJS). The 7% platform commission must be calculated by trusted backend logic, not by the browser.
- Product/store approval is administrator-controlled. Sellers cannot approve their own stores or products.
- Review and test all RLS policies with customer, seller, courier, admin and anonymous sessions before production.

## Money representation

All amounts use integer diram (1 TJS = 100 diram) and currency is explicitly stored as TJS. Do not use JavaScript floating-point values as the authoritative source for prices or totals.
