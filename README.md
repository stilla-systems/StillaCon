# StillaCon Customer Portal (frontend demo)

This is a Next.js customer-dashboard prototype for StillaCon.

## Run locally
- Use Node.js 20.9 or newer.
- Run `npm install`
- Run `npm run dev`
- Open `http://localhost:3000`

## Deploy
Import this repository into Vercel and use the default Next.js build settings.

## Important
This is a frontend demonstration with sample customer, device, usage, and hotspot-session data. The checkout action does not take payment. It does not connect to Paystack, a database, customer authentication, a captive portal, RADIUS, Starlink, or hotspot controllers. Do not treat displayed demo records as live network or payment status.

Production payments and access control require a secure backend, verified payment webhooks, database policies, and network-controller integration. Have the responsible business/account holder configure production payment credentials as protected environment variables; never commit secret keys to GitHub.
