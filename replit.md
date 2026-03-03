# Benchmark Bank Website Replica

## Overview
A replica of the Benchmark Bank online banking website with login, dashboard, and profile pages.

## Architecture
- **Frontend**: React with TypeScript, Tailwind CSS, Wouter routing
- **Backend**: Express.js (minimal, serves static frontend)
- **Styling**: Tailwind CSS with custom bank brand colors (#c8102e red)

## Pages
- `/` - Login page with hero banner and online banking login form
- `/dashboard` - Account dashboard with balances, cards, transactions, quick actions
- `/profile` - My Profile portal with personal info, security, notifications, linked accounts

## Structure
- `client/src/pages/home.tsx` - Login landing page
- `client/src/pages/dashboard.tsx` - Dashboard page after login
- `client/src/pages/profile.tsx` - Profile management page with 4 tabs
- `client/src/App.tsx` - App router

## Design
- Brand red: `#c8102e`
- Font: Playfair Display for headings/logo, Open Sans for body
- Profile user: Justin Theobald, Customer ID BMK-2018-04582

## Navigation Flow
- Login (/) -> Sign In -> Dashboard (/dashboard)
- Dashboard -> My Profile -> Profile (/profile)
- Profile -> Back to Dashboard -> Dashboard
- Any page -> Log Out -> Login (/)
