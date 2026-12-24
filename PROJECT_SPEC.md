# RAVON MARKETPLACE

## Project
A complete multi-vendor marketplace platform.

## Brand
- Name: RAVON
- Languages: Tajik, Russian, English
- Default language: Tajik
- Currency: TJS

## Applications
1. Customer App
2. Seller / Partner App
3. Admin App
4. Courier App

## Business Rules
- Platform commission: 7%
- Standard delivery fee: 10 TJS

## Technology
- Frontend: HTML, CSS, JavaScript, PWA
- Backend: Supabase
- Database: PostgreSQL
- Authentication: Supabase Auth with phone number + SMS OTP (primary sign-in method)
- Storage: Supabase Storage
- Realtime: Supabase Realtime
- Security: Row Level Security

## Quality
- Premium UI/UX
- Responsive design
- Secure authentication
- Fully functional applications
- Automated testing
- Production-ready deployment


## Authentication decision

The primary customer and workforce sign-in method is phone number with SMS one-time password (OTP). Do not substitute email/password without explicit product approval. OTP delivery requires an SMS provider configured in the Supabase project; no credentials belong in frontend code.
