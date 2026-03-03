# Benchmark Bank Website Replica

## Overview
A replica of the Benchmark Bank online banking website with a login page and dashboard.

## Architecture
- **Frontend**: React with TypeScript, Tailwind CSS, Wouter routing
- **Backend**: Express.js (minimal, serves static frontend)
- **Styling**: Tailwind CSS with custom bank brand colors (#c8102e red)

## Pages
- `/` - Login page with hero banner and online banking login form
- `/dashboard` - Account dashboard with balances, cards, transactions, quick actions

## Structure
- `client/src/pages/home.tsx` - Login landing page
- `client/src/pages/dashboard.tsx` - Dashboard page after login
- `client/src/App.tsx` - App router with routes for / and /dashboard

## Design
- Brand red: `#c8102e`
- Dark hover: `#a50d24`
- Font: Playfair Display for headings/logo, Open Sans for body
- Dashboard accounts: Checking ($51,209), Business Checking ($12,309,060), Savings ($1,642,735), Credit Score (780)
- Card holder: Justin Theobald
