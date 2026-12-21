# FreshCart

FreshCart is a Next.js storefront that lets shoppers browse the Route Misr product catalog, search and filter products, and use account, cart, wishlist, and order flows. Catalog and account data are provided by the Route Misr e-commerce API.

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Preview](#preview)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Architecture](#architecture)

## Features

### Storefront

- Home page with product, category, promotion, and benefit sections.
- Product listing and detail pages, including product reviews and related products.
- Search with category, brand, and price filters, sorting, and pagination.
- Category, subcategory, and brand browsing.
- Responsive shared navigation, product cards, loading states, and not-found page.

### Accounts and shopping

- Email/password sign-in through the API and optional Google and Facebook sign-in.
- Sign-up and password recovery with reset-code verification.
- Protected profile, address, cart, wishlist, checkout, and order pages.
- Cart quantity updates and removal, wishlist management, address management, and profile settings.
- Cash-on-delivery order placement and online checkout-session redirect through the API.

## Tech stack

| Technology | Role |
| --- | --- |
| Next.js 16 App Router | Routing, server-rendered pages, server actions, and caching |
| React 19 and TypeScript | UI and application code |
| Tailwind CSS 4 | Styling |
| Base UI and shadcn/ui | Accessible UI primitives and local component implementations |
| NextAuth.js 4 | Session handling and credentials, Google, and Facebook providers |
| React Hook Form and Zod | Form state and input validation |
| Lucide React, React Icons, Swiper, Embla Carousel | Icons and carousel UI |
| ESLint | Linting |

## Preview

The repository includes a local FreshCart logo and home-slider artwork in `src/assets/images/`. It does not include screenshots of the running application.

## Project structure

```text
src/
├── app/                 # App Router layouts, route pages, auth API route, and styles
│   └── (site)/          # Storefront, account, and authentication route groups
├── assets/images/       # Local brand and promotional artwork
├── components/
│   ├── layout/          # Shared header, navigation, benefits strip, and footer
│   └── ui/              # Reusable UI primitives
├── context/             # Client-side cart context
├── features/            # Feature modules: auth, products, search, cart, etc.
├── lib/                 # Shared helpers and server-side session token access
├── nexth-auth/          # NextAuth provider and callback configuration
├── shared/              # Cross-cutting client providers
└── types/               # Shared TypeScript types
```

Feature modules group their own components, types, schemas, services, and server actions. Route files under `src/app/(site)` compose those modules; the `(shop)`, `(account)`, and `(auth)` folders are organizational route groups and do not appear in URL paths.

## Getting started

### Prerequisites

- Node.js compatible with Next.js 16
- npm
- Route Misr API access for catalog and account operations

### Install and run

```bash
npm install
```

Create a `.env.local` file in the project root and add the variables described below. Then start the development server:

```bash
npm run dev
```

Open <http://localhost:3000>.

To create and serve a production build locally:

```bash
npm run build
npm run start
```

Run ESLint with:

```bash
npm run lint
```

## Environment variables

The application calls the Route Misr API at `https://ecommerce.routemisr.com`; that base URL is currently defined in source code and is not configurable by environment variable.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXTAUTH_SECRET` | Yes for sessions and protected routes | Secret used by NextAuth to protect session tokens. Use a unique, private value. |
| `NEXTAUTH_URL` | Needed for online checkout | Base URL included in the API checkout-session request. Set it to the local or deployed app origin. |
| `GOOGLE_CLIENT_ID` | Only for Google sign-in | OAuth client ID for the Google provider. |
| `GOOGLE_CLIENT_SECRET` | Only for Google sign-in | OAuth client secret for the Google provider. |
| `FACEBOOK_CLIENT_ID` | Only for Facebook sign-in | OAuth app ID for the Facebook provider. |
| `FACEBOOK_CLIENT_SECRET` | Only for Facebook sign-in | OAuth app secret for the Facebook provider. |

Example `.env.local` (replace placeholders with your own values):

```dotenv
NEXTAUTH_SECRET=replace-with-a-long-random-secret
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
FACEBOOK_CLIENT_ID=your-facebook-app-id
FACEBOOK_CLIENT_SECRET=your-facebook-app-secret
```

The OAuth variables can be omitted when those providers are not being used. Keep `.env.local` private; environment files are ignored by Git.

## Architecture

The App Router layouts provide global fonts and styles, then wrap site routes with session and cart providers. Storefront pages fetch catalog data through feature services; product and category data use Next.js fetch revalidation. Account operations use server actions and feature services, which read the API token from the encrypted NextAuth session cookie on the server before calling the Route Misr API. The `proxy.ts` route guard redirects unauthenticated visitors away from account routes and signed-in visitors away from sign-in and recovery pages.

The `allorders` route redirects to `/orders`. The home page includes a newsletter form UI, but newsletter subscriptions are not connected to an API.
