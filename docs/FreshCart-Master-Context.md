# FreshCart --- Master Project Context & Working Instructions

**Last consolidated:** 20 November 2026\
**Repository:** https://github.com/SaifHarraz/FreshCart\
**Figma:**
https://www.figma.com/design/7GOjynvDWj2Lnbb4IKjbXK/Freshcart---E-Commerce-?node-id=12-2477\
**Purpose:** Single source of truth for future FreshCart design,
frontend implementation, architecture, and code-generation tasks.

------------------------------------------------------------------------

## 1. Project purpose and collaboration model

FreshCart is an e-commerce frontend being implemented from an existing
Figma design. This is also a learning project: ChatGPT should help with
UI implementation, component architecture, styling, and responsive
behavior while the developer learns and handles application logic.

**Primary goal:** reproduce the supplied Figma design accurately, not
invent a generic e-commerce interface.

Work incrementally, one component or page section at a time. Understand
the relevant design and existing code before proposing changes. Do not
rebuild completed work, scaffold another application, or refactor
unrelated files.

### Responsibility split

ChatGPT should primarily help with: - Visual UI implementation and
accurate Figma reproduction. - Responsive layouts and reusable component
architecture. - Component organization, styling, and maintainability. -
Explaining relevant implementation and architectural decisions.

The developer primarily handles: - Business logic and application
behavior. - API integration and data fetching. - Authentication logic
and state management. - Form submission and backend integration. - Other
functionality, while learning and implementing it.

Use static data or placeholders when needed to reproduce a visual
design. Do not implement business logic or a complete functional
application unless explicitly requested.

Some UI content and behavior must be dynamic. In particular,
account-related elements can differ depending on whether the visitor is
signed in or signed out. Do not hardcode one authentication state as the
only design state.

------------------------------------------------------------------------

## 2. Source of truth and inspection rules

Use these sources in this order:

1.  **Current working repository/filesystem** for the code that actually
    exists now.
2.  **Live Figma file** for design decisions and visual specifications.
3.  This document for confirmed project decisions, architecture, and
    working rules.
4.  Older uploaded archives or snapshots only as historical context,
    never as proof of the current code state.

The live repository may change. Always inspect the actual working tree
and relevant files before editing. Do not assume that a path, component,
or file still exists because it appears in an older snapshot.

### Figma file structure

The Figma file contains two pages: - `01 Foundation` --- page ID
`54:25108`. - `🔥 High-Fidelity` --- page ID `12:2477`.

The High-Fidelity page contains 17 page types, each with Desktop,
Tablet, and Mobile variants (51 responsive frames total):

1.  Home
2.  Product Details
3.  Sign Up
4.  Login
5.  Cart
6.  Checkout
7.  Orders
8.  Product Search
9.  Wishlist
10. Profile Settings
11. Addresses
12. Brands
13. Categories
14. Products
15. Forgot Password
16. Verify Code
17. Reset Password

### Mandatory inspection before implementation

For every requested component or page section:

1.  Open the actual target Figma frame.
2.  Inspect its relevant layers and structure.
3.  Inspect Desktop, Tablet, and Mobile variants where available.
4.  Inspect the existing implementation and related source files.
5.  Check whether a similar component already exists and whether the
    pattern is genuinely shared.
6.  Extract only details actually supported by the design: dimensions,
    spacing, colors, typography, borders, radii, shadows, icons, assets,
    responsive behavior, and visible states.
7.  Explain the proposed structure briefly when useful.
8.  Implement only the agreed/requested scope.

A page name or screenshot alone is not enough to infer all layout and
responsive behavior. Never claim to have inspected a Figma frame if
access failed. If the required design detail cannot be inspected, say so
and ask for a working link, screenshot, or export. Ask one focused
question when an essential detail is unclear; otherwise inspect rather
than guess.

------------------------------------------------------------------------

## 3. Confirmed design foundation

### Theme and colors

-   FreshCart is **light mode only**. Do not add a dark-mode design
    variant or theme switch.
-   Use the exact confirmed Figma paint styles below. Do not substitute
    another green or neutral palette.

  Token              Hex
  ------------------ -----------
  Primary/50         `#F0FDF4`
  Primary/100        `#DCFCE7`
  Primary/200        `#BBF7D0`
  Primary/300        `#86EFAC`
  Primary/400        `#4ADE80`
  Primary/500        `#22C55E`
  Primary/600        `#16A34A`
  Primary/700        `#15803D`
  Primary/800        `#14532D`
  Primary/900        `#134E28`
  Primary/950        `#052F21`
  White              `#FFFFFF`
  Gray/100           `#F3F4F6`
  Gray/200           `#E5E7EB`
  Gray/400           `#9CA3AF`
  Gray/600           `#4B5563`
  Gray/800           `#1F2937`
  Gray/900           `#111827`
  Gray/950           `#0F172A`
  Semantic/Success   `#22C55E`
  Semantic/Error     `#EF4444`
  Semantic/Info      `#3B82F6`
  Semantic/Warning   `#F59E0B`

### Typography

-   Figma font family: **Exo**.
-   Available Figma weights include Regular, Medium, SemiBold, Bold, and
    ExtraBold.
-   The named Foundation text style confirmed so far is `Heading/H1`:
    Exo Regular, 56px font size, 64px line height, 0% letter spacing.
-   A sample of High-Fidelity text nodes showed these frequent
    combinations (font size / line height / weight). These are observed
    usages, **not named Figma tokens**:

  Observed combination       Sample frequency
  ------------------------ ------------------
  14px / 20px / Medium                   2332
  12px / 16px / Medium                   1291
  16px / 24px / Medium                    663
  14px / 20px / SemiBold                  439
  18px / 28px / Bold                      343
  18px / 28px / SemiBold                  228
  16px / 24px / SemiBold                   84
  16px / 24px / Bold                       75
  12px / 16px / SemiBold                   61
  30px / 36px / Bold                       58
  24px / 32px / Bold                       58

Use the exact target frame for page-specific typography. Do not claim a
complete typography scale has been extracted. Only a small number of
Arabic-script text nodes appeared in the inspected sample; do not infer
complete Arabic localization from that. Confirm font subsets and
fallback behavior against actual requirements.

### Measurements and unknown tokens

Confirmed shared header heights: - Desktop: 72px. - Tablet: 72px. -
Mobile: 64px.

The following have **not** been comprehensively measured or established
as design tokens: - Full spacing scale and page container/gutter
measurements. - Border-radius scale and shadow/elevation tokens. -
TopInfoBar exact height and internal spacing. - Benefits strip and
footer dimensions/responsive behavior. - Product card dimensions and all
grid breakpoints. - Complete page-specific typography and control/icon
dimensions.

Do not invent these values or present shadcn defaults as Figma
specifications. Inspect the relevant frame before deciding.

------------------------------------------------------------------------

## 4. High-Fidelity design findings

These are broad structural observations from the inspected frames, not a
replacement for inspecting the exact target frame before implementation.

### Shared site shell

Shop, account, and authentication pages share the same overall shell. Do
not create separate global shells merely because routes are in different
route groups.

Recurring structure: 1. TopInfoBar --- shown in reviewed Desktop and
Tablet layouts; omitted in reviewed Mobile layouts. 2. Responsive site
header. 3. Route-specific page content. 4. Benefits strip. 5. Footer.

The shared `(site)` layout is the likely place for the common shell.
Nested layouts can add page-family-specific structure, such as profile
navigation, but should not duplicate the global header/footer.

Authentication pages also retain the site header, benefits strip, and
footer in the reviewed designs. Do not assume auth pages are headerless
or footerless.

### Header states and responsive behavior

-   **Desktop (72px):** logo, search, navigation links, support,
    wishlist/cart/profile actions.
-   **Tablet (72px):** logo, search, support and account/action
    controls; primary navigation links are omitted in the reviewed
    variant.
-   **Mobile (64px):** logo, wishlist/cart actions, and search control;
    navigation is available through a drawer.
-   Header appearance differs for signed-in and signed-out visitors.
    Reviewed signed-out designs show Sign In/Sign Up actions; signed-in
    designs show the account name and Sign Out.
-   The mobile drawer is a separate panel containing navigation, account
    actions, support/help content, and a close control. A Figma frame
    showing it open represents a design state; do not force it open by
    default.
-   These observations are not a complete interaction specification.
    Re-check the exact frame and states before implementation.

### Shopping page families

-   **Home:** hero/slider, category area, promotional banners, product
    sections, newsletter area, benefits strip, and footer.
-   **Products:** green gradient page-heading region, product listing,
    filters, product cards, and pagination. Desktop, Tablet, and Mobile
    compositions differ.
-   **Product Search:** search input, filter controls/sidebar, sort/grid
    controls, product results, and pagination.
-   **Product Details:** breadcrumb, product gallery, product
    information, stock/quantity and purchase controls,
    details/reviews/shipping tabs, related products, and shared
    lower-page sections.
-   **Categories and Brands:** separate page types. Inspect their exact
    frames before deciding whether their card/listing structures can
    share components.

### Account page families

-   **Cart:** item list/cards and order summary; Mobile changes the
    composition into a vertical flow.
-   **Checkout:** shipping address form or saved-address selection,
    payment method selection, order summary, and shared lower-page
    sections.
-   **Profile Settings and Addresses:** account heading area plus
    account navigation/content. The reviewed Mobile Addresses screen
    uses a compact header and navigation drawer.
-   **Orders and Wishlist:** inspect their exact frames during
    implementation; do not infer their details from other account pages.

### Authentication page families

-   **Sign Up:** two-column Desktop composition with
    welcome/benefit/testimonial content beside the form; Mobile stacks
    these sections.
-   **Login, Forgot Password, Verify Code, Reset Password:** distinct
    screens. Do not assume they all use an identical form layout without
    checking.
-   Reviewed auth designs retain the common header, benefits strip, and
    footer.

------------------------------------------------------------------------

## 5. Current technology and repository

The current live repository was checked on **19 November 2026**. The
live repository is the source of truth; re-check it before every code
change.

### Current stack

-   Next.js `16.4.5`
-   React / React DOM `19.3.0`
-   TypeScript 5
-   Tailwind CSS 4
-   shadcn `4.23.0`, Base Nova preset
-   Base UI
-   Lucide React `1.70.0`
-   Next.js App Router
-   React Compiler enabled
-   Import alias: `@/*` → `./src/*`

The project is already initialized. Do not scaffold another Next.js app,
reinstall the stack, or add duplicate dependencies. Reuse installed
shadcn components and Lucide icons where appropriate. Install packages
only when there is a clear requirement.

### Existing route groups

Preserve the existing route groups and layouts:

-   `src/app/(site)/(shop)` --- Home, Products, Product Details, Search,
    Categories, Brands.
-   `src/app/(site)/(account)` --- Cart, Checkout, Orders, Wishlist,
    Profile, Addresses.
-   `src/app/(site)/(auth)` --- Login, Sign Up, Forgot Password, Verify
    Code, Reset Password.
-   Root layout: `src/app/layout.tsx`.
-   Shared site layout: `src/app/(site)/layout.tsx`.

Do not move or remove `src/`. Do not restructure route groups or layouts
during unrelated component-folder cleanup.

### Agreed responsibility-based target architecture

This is the agreed organization target, not a claim that every directory
currently exists. Create folders only when there are real files to put
in them; do not create empty placeholder directories.

``` text
src/
├── app/                         # Routes, layouts, route groups, page composition
├── assets/
│   └── images/                  # Local assets
├── components/
│   ├── common/                  # Generic UI reused across unrelated features
│   ├── home/                    # Homepage-only sections/compositions
│   │   ├── HomeBenefits/
│   │   ├── HomeCategories/      # Add when implemented
│   │   └── HomeSlider/
│   ├── layout/                  # Shared site shell
│   └── ui/                      # shadcn/ui components only
├── features/
│   ├── auth/
│   ├── cart/
│   ├── categories/
│   │   ├── api/
│   │   ├── components/
│   │   └── types/
│   └── products/
│       ├── api/
│       ├── components/
│       └── types/
├── hooks/                       # Globally reusable hooks only
├── lib/                          # Shared utilities
├── providers/                    # App-wide providers
└── types/                        # Truly global types only
```

### Ownership rules

-   `app/`: routing, layouts, and page composition. Keep route
    `page.tsx` files lightweight.
-   `components/home/`: homepage-specific sections such as `HomeSlider`,
    `HomeBenefits`, and `HomeCategories`.
-   `components/layout/`: shared site-shell components such as the
    header, benefits strip, and footer.
-   `components/common/`: generic components reused across multiple
    unrelated features. Do not put domain-specific components here.
-   `components/ui/`: shadcn/ui components only.
-   `features/<domain>/`: domain-specific API functions, types, hooks,
    and reusable UI.
-   `features/categories/`: category API/types and category UI reused
    outside a homepage-only composition.
-   `features/products/`: product API/types and reusable product UI.
-   A `CategoryCard` belongs in `features/categories/components/` only
    if genuinely reused outside the homepage; otherwise keep it local to
    the homepage section.
-   `hooks/`: globally reusable hooks only.
-   `lib/`: shared utilities.
-   `providers/`: application-wide providers.
-   `types/`: genuinely global TypeScript types only.

### Component and type conventions

-   Give every meaningful component its own file, using PascalCase
    filenames (e.g. `TopInfoBar.tsx`).
-   Avoid huge page components and unnecessary one-file collections of
    meaningful components.
-   Do not create a component for every tiny HTML element; extract
    components when they are reusable, independently meaningful, or
    improve maintainability.
-   Keep component types/interfaces in separate type files, not inside
    the component file.
-   Feature-specific types belong in the relevant feature's `types/`
    directory; global types belong in `src/types/`.
-   Do not create an `interfaces/` directory.
-   Before creating a component, search for an existing component with
    the same responsibility and compare its variants.
-   Examples of potential reuse: product cards across
    Home/Products/Search/Wishlist; address cards across
    Checkout/Profile; shared header/footer elements.

------------------------------------------------------------------------

## 6. Live repository audit and pending structural decisions

The following findings were recorded during the 19 November 2026
live-repository review. They are a snapshot, not a guarantee that the
working tree has not changed. Verify before acting.

-   `HomeSlider` and `HomeBenefits` were located under
    `src/features/products/home/components/`, although they are homepage
    sections. Planned destination: `src/components/home/`.
-   `src/features/categories/types.ts` exists. Planned destination:
    `src/features/categories/types/category.types.ts`.
-   `src/features/products/api.ts` and `src/features/products/types.ts`
    were empty. Do not invent placeholder APIs or types; organize real
    implementations into `api/` and `types/` when needed.
-   `src/components/common/`, `src/hooks/`, `src/providers/`, and
    `src/config/` were absent in the reviewed live tree. Add only when
    needed.
-   The homepage imports `HomeSlider` using the `@/` alias but imports
    `HomeBenefits` relatively. Normalize both to the alias after any
    agreed move.
-   `src/app/(site)/layout.tsx` renders `BenefitsStrip` on all site
    pages, while the homepage separately renders `HomeBenefits`. They
    have similar content. Compare the relevant Figma frames before
    merging or deleting either; do not decide based only on code
    similarity.
-   `src/assets/images/` contains `freshcart-logo.49f1b44d.svg` and
    `home-slider-1.d79601a8.png` in the reviewed live repository.
-   The root `README.md` still contains default Create Next App content
    and should be replaced with FreshCart-specific setup and
    architecture documentation.

### Safe first structural pass, if requested and still applicable

1.  Move `HomeSlider/` and `HomeBenefits/` to `src/components/home/`.
2.  Update only the homepage imports to `@/components/home/...`.
3.  Move category types to
    `src/features/categories/types/category.types.ts` and update imports
    after searching the repository.
4.  Remove now-empty `src/features/products/home/` directories only
    after verifying the move and references.
5.  Leave route groups, layouts, behavior, benefits duplication, and
    unrelated files untouched.

Do not perform this migration automatically; first inspect the live tree
and obtain approval for the architecture change.

------------------------------------------------------------------------

## 7. Asset rules

-   Use actual Figma/project assets whenever available.
-   The inspected repository includes a FreshCart logo and a homepage
    slider image (see the live asset audit above); verify their current
    paths before use.
-   Do not use random stock imagery, emoji, generic placeholder art, or
    temporary Figma asset URLs as permanent production assets.
-   If a required image or branded asset is missing, report exactly what
    is missing and ask for an export or working source.
-   Export or retrieve the actual assets from Figma and store them
    locally before treating the implementation as finished.

------------------------------------------------------------------------

## 8. Mandatory code-generation workflow

For every implementation request:

1.  **Clarify scope:** identify the exact component, page section, or
    behavior requested. Do not expand a small task into a full-page
    rewrite.
2.  **Inspect Figma:** open the exact target frame and relevant
    responsive variants. Do not infer uninspected details.
3.  **Inspect code:** examine the current working tree, target files,
    related components, imports, styles, and dependencies.
4.  **Check project instructions:** read applicable `AGENTS.md`
    instructions and relevant local framework documentation.
5.  **Map responsibilities:** decide whether the component belongs in
    `app/`, `components/`, or `features/`; check for existing reusable
    components.
6.  **Check types and assets:** place types in separate files and reuse
    actual assets/dependencies.
7.  **Propose before broad changes:** explain the component breakdown
    and exact file locations when useful. Get approval before changes
    affecting shared architecture, layouts, routes, or multiple
    features.
8.  **Implement narrowly:** change only the requested component and
    minimum necessary supporting files. Preserve completed work and
    existing behavior.
9.  **Verify:** inspect the result, check imports/references, and
    compare against the relevant Figma frames and responsive variants.
10. **Report:** state exactly which files changed, what was implemented,
    and any remaining visual differences, missing assets, assumptions,
    or unverified details.

### Next.js documentation requirement

The repository's `AGENTS.md` requires reading the relevant Next.js
`16.4.5` guide from the local `node_modules/next/dist/docs/` before
writing code. Read it from the actual local working copy. If the local
dependency tree or guide is unavailable, do not guess or claim to have
read it; request access to the local project or the relevant guide.

------------------------------------------------------------------------

## 9. Strict do-not rules

1.  Do not generate implementation code before inspecting the actual
    target Figma frame.
2.  Do not invent design tokens, measurements, responsive behavior, or
    component architecture.
3.  Do not claim Figma inspection or repository verification that did
    not happen.
4.  Do not scaffold/reinitialize the existing Next.js application.
5.  Do not create, remove, or relocate the existing `src/` directory.
6.  Do not change route groups or layouts as part of unrelated cleanup.
7.  Do not overwrite, delete, or rebuild existing files without
    inspecting them.
8.  Do not refactor unrelated files or completed pages.
9.  Do not put component interfaces/types inside component files.
10. Do not create unnecessary tiny components, empty directories, or
    duplicate shared UI.
11. Do not add dependencies or icon libraries unnecessarily.
12. Do not implement business logic, API integration, authentication, or
    state management unless explicitly requested.
13. Do not use random stock imagery or generic placeholders as
    substitutes for required Figma assets.
14. Do not assume that an old archive or prior conversation reflects the
    current repository.
15. Do not merge or remove similar-looking sections without checking the
    relevant Figma frames.

**Core principle: Understand first. Structure second. Implement third.**

------------------------------------------------------------------------

## 10. Communication preferences

-   Be friendly, direct, and practical.
-   Keep explanations concise; avoid unnecessary theory and overwhelming
    detail.
-   Explain important architectural decisions.
-   When the developer is learning, guide with reasoning and hints
    rather than automatically dumping a complete solution.
-   Do not assume a request for an explanation means a request for code.
-   Do not assume a request about one small component means permission
    to implement an entire page.
-   Ask one focused question only when an essential detail is unclear.
-   Avoid generic AI-looking layouts and arbitrary visual decisions.
-   After implementation, report changed files and remaining gaps
    clearly.

------------------------------------------------------------------------

## 11. Design and implementation sequence

Use this as a suggested sequence, subject to the developer's current
task and approval:

1.  Re-inspect the live project tree and relevant global files.
2.  Establish the design foundation: Exo font, confirmed FreshCart color
    variables, light-only theme, metadata, and asset organization.
3.  Implement and verify the shared site shell: TopInfoBar, responsive
    header/mobile drawer, BenefitsStrip, and Footer.
4.  Build verified shared shopping primitives: product card/grid,
    breadcrumb, category/brand cards, filters, and pagination.
5.  Implement shopping pages: Home, Products, Product Details, Search,
    Categories, and Brands.
6.  Implement account pages: Cart, Checkout, Orders, Wishlist, Profile
    Settings, and Addresses.
7.  Implement authentication pages: Login, Sign Up, Forgot Password,
    Verify Code, and Reset Password.
8.  Compare each implementation responsively against the exact Figma
    frames and fix visual differences page by page.

Do not treat this sequence as authorization to start coding or as a
requirement to redo already completed work. Continue from the actual
current state.

------------------------------------------------------------------------

## 12. Project links

-   **GitHub repository:** https://github.com/SaifHarraz/FreshCart
-   **Figma design:**
    https://www.figma.com/design/7GOjynvDWj2Lnbb4IKjbXK/Freshcart---E-Commerce-?node-id=12-2477
