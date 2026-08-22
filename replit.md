# Benchmark Bank Website Replica

## Overview
A replica of the Benchmark Bank online banking website with login, dashboard, account history, and profile pages.

## Run on Replit
- Start the existing **Start application** workflow, or run `npm run dev`.
- The app listens on port 5000 and opens in the Replit preview.

## Architecture
- **Frontend**: React with TypeScript, Tailwind CSS, Wouter routing
- **Backend**: Express.js (minimal, serves static frontend)
- **Styling**: Tailwind CSS with custom bank brand colors (#c8102e red)

## Pages
- `/` - Login page with hero banner and online banking login form (credential-validated)
- `/dashboard` - Account dashboard with clickable account cards, bank cards, quick actions, transactions
- `/account/:id` - Account history dashboard with transaction table, search, filter, pagination
- `/profile` - My Profile portal with personal info, security, notifications

## Structure
- `client/src/pages/home.tsx` - Login landing page with credential validation
- `client/src/pages/dashboard.tsx` - Dashboard with clickable account cards
- `client/src/pages/account-history.tsx` - Account transaction history page
- `client/src/pages/profile.tsx` - Profile management page with 3 tabs
- `client/src/lib/accounts.ts` - Account data, transactions, and utility functions
- `client/src/App.tsx` - App router

## Account Owner
- Name: Wayne B Peacock
- Address: 308 Prairie Ronde Street Apartment 1, Decatur, MI 49045
- Login credentials: username/password validated on login page
- Customer ID: BMK-2018-01310

## Accounts
- Checking (****4933): $2,567,000.00
- Business Checking (****1310): $114,332.00
- Credit (****7291): 780 credit score
- Savings (****4933): $1,215.00

## Navigation Flow
- Login (/) -> Sign In (validated credentials) -> Dashboard (/dashboard)
- Dashboard -> Click Account Card -> Account History (/account/:id)
- Dashboard -> My Profile -> Profile (/profile)
- Account History -> Back to Dashboard -> Dashboard
- Any page -> Log Out -> Login (/)
