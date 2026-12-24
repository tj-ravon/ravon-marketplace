# RAVON Marketplace — Architecture baseline

## Application boundaries

The product has four user experiences with distinct responsibilities and visual identities:

1. Customer: browse approved listings, manage own cart and orders, track own delivery.
2. Seller/Partner: manage an approved store, its listings, inventory and incoming orders.
3. Admin: manage platform operations with explicitly granted administrative permissions.
4. Courier: access only deliveries assigned to the authenticated courier and update permitted delivery states.

A route or hidden navigation item is not an authorization boundary. Every protected data operation must be checked by PostgreSQL RLS and, where needed, a trusted server-side function.

## Backend integration

A new Supabase project will be connected using:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Only a publishable/anon client key belongs in the browser. Secret and service-role keys must remain server-side. Do not invent project URLs or credentials.

## Planned domain modules

- Identity and profiles
- Roles, seller applications and courier onboarding
- Stores, categories, products and inventory
- Cart, checkout, orders and order items
- Payments and refunds
- Delivery assignments and tracking events
- Notifications and audit events

## Core integrity requirements

- Store prices and totals in integer minor units or a documented exact decimal strategy; never use floating-point arithmetic for money.
- Store currency explicitly (TJS for the initial market).
- Calculate platform commission and delivery fees in trusted backend logic.
- Keep immutable order-item snapshots of product title, price and seller at purchase time.
- Use explicit order and delivery state machines; reject invalid transitions.
- Use idempotency for payment and order-creation operations.
- Record administrative and financial actions in an audit trail.
- Apply least-privilege RLS policies and test both allowed and denied access.

## Delivery sequence

1. Product foundation and navigation (current branch).
2. Supabase schema migrations, seed-free initial setup and RLS tests.
3. Authentication, profile provisioning and secure role assignment.
4. Seller onboarding and catalogue.
5. Customer discovery, cart and checkout.
6. Order orchestration, payment integration and refunds.
7. Courier assignment and delivery tracking.
8. Admin operations, audit and reporting.
9. Automated tests, accessibility, performance and deployment.

No backend-dependent feature should be presented as complete before its service, policy and tests exist.
