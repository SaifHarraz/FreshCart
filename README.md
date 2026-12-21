# FreshCart

FreshCart is a responsive e-commerce frontend built as a learning project. Its UI follows the FreshCart Figma design and uses the Route Misr e-commerce API for product, category, subcategory, and brand data.

## Features

- Responsive storefront with home, product listing, product details, search, categories, subcategories, and brands pages.
- Search results with filtering and sorting controls.
- Account and checkout screens, plus sign-in, sign-up, and password recovery screens.
- Shared site header, benefits strip, and footer.

Credentials sign-in and social sign-in use NextAuth. Signup, password recovery, account management, cart, wishlist, and checkout features call the Route Misr API through feature services and server actions where applicable.

## Tech stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui components using the Base Nova style and Base UI
- Lucide React icons
- React Hook Form and Zod for form UI and validation

## Getting started

### Requirements

- Node.js compatible with Next.js 16
- npm
- NextAuth configuration for authenticated features

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app. Configure these environment variables before using authentication and checkout:

| Variable | Purpose |
| --- | --- |
| `NEXTAUTH_SECRET` | Signs and encrypts the NextAuth session. |
| `NEXTAUTH_URL` | The application URL used when creating checkout sessions. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in credentials. |
| `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` | Facebook sign-in credentials. |

The product catalog uses the public Route Misr API. Social sign-in requires matching provider credentials; credentials sign-in uses the Route Misr API.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build locally. |
| `npm run lint` | Run ESLint. |

## Project structure

```text
src/
├── app/             # App Router routes, layouts, and page composition
├── assets/images/   # Local project images and logo
├── components/
│   ├── layout/      # Shared site shell
│   └── ui/          # shadcn/ui components
└── features/        # Feature-specific components, data, services, and types
```

Routes are grouped under `src/app/(site)`:

- Storefront: `/`, `/products`, `/products/[id]`, `/search`, `/categories`, `/categories/[id]/subcategories`, `/brands`, and `/brands/[id]`.
- Account: `/cart`, `/checkout`, `/orders`, `/wishlist`, `/profile`, `/profile/settings`, and `/profile/addresses`.
- Authentication: `/login`, `/signup`, `/forgot-password`, `/verify-code`, and `/reset-password`.

## Design and project references

- [Figma design](https://www.figma.com/design/7GOjynvDWj2Lnbb4IKjbXK/Freshcart---E-Commerce-?node-id=12-2477)
- [API documentation](https://documenter.getpostman.com/view/5709532/2s93JqTRWN)
- [GitHub repository](https://github.com/SaifHarraz/FreshCart)
- [Development deployment](https://fresh-cart-git-dev-saifharrazs-projects.vercel.app/)
- [Main deployment](https://fresh-cart-git-main-saifharrazs-projects.vercel.app/)

## Contributing

Keep changes aligned with the existing design and feature boundaries. Before changing a page, inspect the relevant Figma frame and the current implementation. See [AGENTS.md](AGENTS.md) and [docs/FreshCart-Master-Context.md](docs/FreshCart-Master-Context.md) for project conventions and implementation guidance.
