# Benchmark Bank Website Replica

## Overview
A replica of the Benchmark Bank online banking website with login, dashboard, account history, and profile pages.

## Architecture
- **Frontend**: React with TypeScript, Tailwind CSS, Wouter routing
- **Backend**: Express.js (minimal, serves static frontend)
- **Styling**: Tailwind CSS with custom bank brand colors (#c8102e red)

## Pages
- `/` - Login page with hero banner and online banking login form
- `/dashboard` - Account dashboard with clickable account cards, bank cards, quick actions, transactions
- `/account/:id` - Account history dashboard with transaction table, search, filter, pagination
- `/profile` - My Profile portal with personal info, security, notifications

## Structure
- `client/src/pages/home.tsx` - Login landing page
- `client/src/pages/dashboard.tsx` - Dashboard with clickable account cards
- `client/src/pages/account-history.tsx` - Account transaction history page
- `client/src/pages/profile.tsx` - Profile management page with 3 tabs
- `client/src/lib/accounts.ts` - Account data, transactions, and utility functions
- `client/src/App.tsx` - App router

## Accounts
- Checking (****4582): $51,209.00
- Business Checking (****1981): $12,309,060.00
- Credit (****7291): 780 credit score
- Savings (****9833): $1,642,735.00

## Navigation Flow
- Login (/) -> Sign In -> Dashboard (/dashboard)
- Dashboard -> Click Account Card -> Account History (/account/:id)
- Dashboard -> My Profile -> Profile (/profile)
- Account History -> Back to Dashboard -> Dashboard
- Any page -> Log Out -> Login (/)
