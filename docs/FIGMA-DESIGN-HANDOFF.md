# FreshCart [E-Commerce] — Complete Figma Design Handoff Specification

> **Document Status:** Complete Read-Only Extraction  
> **Source Figma Document:** Freshcart  [E-Commerce] (`7GOjynvDWj2Lnbb4IKjbXK`)  
> **Extracted Timestamp:** 2026-11-20  
> **Verified Account:** Saif Harraz (`saifharraz6@gmail.com` / User ID `1659212075106527216`)  
> **Target Currency:** Egyptian Pound (`EGP`)  
> **Design Framework:** Tailwind CSS compatible 8pt grid with custom tokens  

---

## 1. Executive Summary & Document Discovery

This specification provides the complete engineering handoff for the **FreshCart E-Commerce Platform**. All metadata, dimensions, typography scales, color codes, and component hierarchies have been directly retrieved via the Figma REST API from node `12:2477` on the `🔥 High-Fidelity` page.

### Discovery Numbers
- **Discovered Pages:** 2 (`01 Foundation` [ID: `54:25108`], `🔥 High-Fidelity` [ID: `12:2477`])
- **Total Top-Level Frames:** 69 (51 responsive UI screens + 17 canvas section labels + 1 foundation frame)
- **Responsive Screen Types:** 17 unique e-commerce page flows, each designed across **Desktop** (1920px), **Tablet** (1024px), and **Mobile** (390px)
- **Screenshots Captured & Downloaded:** 51 complete high-resolution PNG renders stored locally in `/mnt/documents/screenshots/`
- **Component Definitions:** 4,702 components indexed across 19 component sets, with 4,814 live canvas instances
- **Extracted Properties:** Full node tree, frame positions, dimensions, layout properties, text styles, color fills, strokes, effects, and responsive layout constraints.
- **Unavailable Properties:** Dedicated Figma Variables REST endpoint (`/variables/local` returned 403 Forbidden due to plan permission boundaries); all token values were extracted directly from the live AST.

---

## 2. Global Design System & Tokens

### 2.1 Color Palette
The color system centers around a fresh agricultural green brand identity paired with clean neutral slates and focused semantic accents.

| Role | Token Name | Hex Value | RGB Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Brand** | `primary-600` | `#16A34A` | `rgb(22, 163, 74)` | Primary action buttons, active navigation indicators, price highlights |
| **Primary Light** | `primary-100` | `#DCFCE7` | `rgb(220, 252, 231)` | Category badge backgrounds, subtle feature bars, toast alerts |
| **Primary Dark** | `primary-700` | `#15803D` | `rgb(21, 128, 61)` | Button hover states, dark brand contrast elements |
| **Warning / Star** | `amber-400` | `#FCC800` | `rgb(252, 200, 0)` | Customer review star ratings, special highlight badges |
| **Danger / Discount**| `red-500` | `#FB2C36` | `rgb(251, 44, 54)` | Sale/discount tags, deal countdowns, cart item removal |
| **Accent Special** | `purple-600` | `#7F22FE` | `rgb(127, 34, 254)` | Limited-time deals, premium product badges |
| **Heading Text** | `slate-900` | `#101828` | `rgb(16, 24, 40)` | High-emphasis display titles, modal headers, major titles |
| **Body Text Dark** | `slate-800` | `#1E2939` | `rgb(30, 41, 57)` | Section titles, product names, price numerals |
| **Body Text Mid** | `slate-600` | `#4A5565` | `rgb(74, 85, 101)` | Product descriptions, secondary labels, metadata |
| **Muted Text** | `slate-500` | `#6A7282` | `rgb(106, 114, 130)` | Breadcrumb trails, inactive icons, footer links |
| **Placeholder / Border**| `slate-400` | `#99A1AF` | `rgb(153, 161, 175)` | Input placeholder text, disabled checkboxes, subtle dividers |
| **Border Light** | `slate-200` | `#E5E7EB` | `rgb(229, 231, 235)` | Card borders, table cell rules, search input border |
| **Page Surface** | `slate-50` | `#F9FAFB` | `rgb(249, 250, 251)` | Main background under containers, cart section backgrounds |
| **Card Surface** | `white` | `#FFFFFF` | `rgb(255, 255, 255)` | Product cards, dialog modals, navbar, checkout forms |

### 2.2 Typography Scale
- **Primary Typeface:** `Exo` (Google Font: `https://fonts.google.com/specimen/Exo`)
- **Fallback Stack:** `Exo, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Dominant Weights:** Medium (`500`), SemiBold (`600`), Bold (`700`)

| Token | Size | Line Height | Weight | Tailwind Equivalent | Primary Application |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-hero` | 30px | 36px (1.2) | 700 (Bold) | `text-[30px] leading-9 font-bold` | Main carousel hero banner, auth title headers |
| `heading-lg` | 24px | 32px (1.33) | 700 (Bold) | `text-2xl leading-8 font-bold` | Product title on details page, Cart title, Orders title |
| `heading-md` | 18px | 28px (1.55) | 700 (Bold) | `text-lg leading-7 font-bold` | Section headings ("Featured Products", "Deal of the Day") |
| `heading-sm` | 16px | 24px (1.5) | 600 (SemiBold) | `text-base leading-6 font-semibold` | Product card titles, form section labels, table headings |
| `body-default` | 14px | 20px (1.43) | 500 (Medium) | `text-sm leading-5 font-medium` | Navigation items, input fields, body copy, button labels |
| `body-bold` | 14px | 20px (1.43) | 600 (SemiBold) | `text-sm leading-5 font-semibold` | Product prices in EGP, card ratings, active tab labels |
| `caption` | 12px | 16px (1.33) | 500 (Medium) | `text-xs leading-4 font-medium` | Category tags, review counts in parentheses, status tags |

### 2.3 Spacing & Layout System
- **Grid Units:** Standard 8px system with 4px half-steps (`2px, 4px, 6px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px`)
- **Corner Radii:**
  - `rounded-sm`: 4px (small chips, micro badges)
  - `rounded-md`: 8px (buttons, text inputs, dropdown selects)
  - `rounded-lg`: 12px (product cards, promo banners, modals)
  - `rounded-xl`: 16px (large feature containers, promo hero cards)
  - `rounded-full`: 9999px (circular avatar wrappers, category pill icons, counter badges)

---

## 3. Responsive Breakpoints & Viewport Grid

The Figma document establishes three primary responsive artboards:

| Viewport | Frame Width | Active Grid Container | Content Columns | Gutter |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop** | `1920px` | `1536px` (`max-w-screen-2xl`) or `1280px` (`max-w-7xl` on auth) | 12 Columns | 24px / 32px |
| **Tablet** | `1024px` | `960px` | 8 Columns | 20px / 24px |
| **Mobile** | `390px` | `358px` (16px horizontal margins) | 4 Columns / 1-2 Card Grid | 12px / 16px |

---

## 4. Shared Layout Shells & Repeated Patterns

### 4.1 Top Announcement & Utility Bar (`div.hidden` — ID: `16:4857`)
- **Dimensions:** 1920px wide × 41px tall. Hidden on mobile (`hidden md:flex`).
- **Left Slot:** Promotional banner text: `"Free Shipping on Orders 500 EGP"` with delivery truck icon.
- **Center Slot:** `"New Arrivals Daily"`.
- **Right Slot:**
  - Customer contact: `+1 (800) 123-4567` (phone icon)
  - Support email: `support@freshcart.com` (mail icon)
  - User profile menu: Displays authenticated user handle (`"Usama"`) with dropdown chevron and `"Sign Out"` action.

### 4.2 Primary Navigation Header (`header.sticky` / `Slider` — ID: `16:7255` & `24:3093`)
- **Dimensions:** 1920px wide × 72px tall. Sticky positioning (`sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm`).
- **Elements:**
  1. **Brand Logo:** `FreshCart` logotype with green grocery cart/leaf icon.
  2. **Global Search Input:** Centered container with search icon, placeholder `"Search for products, brands and more..."`, with instant auto-suggest dropdown.
  3. **Nav Links:** `"Home"`, `"Shop"`, `"Categories"`, `"Brands"`, `"Support"`, `"24/7 Help"`.
  4. **Action Triggers:**
     - Wishlist button with red notification badge count.
     - Cart trigger button with green badge showing item count + total currency sum (`"0 EGP"` or `"191 EGP"`).
     - User Avatar / Account Quick-access.

### 4.3 Feature Value Propositions Bar (`div.bg-primary-50` — ID: `16:7033`)
- **Dimensions:** 1920px wide × 98px tall. Light green background (`#F0FDF4` / `#DCFCE7`).
- **4 Value Highlights (flex grid 4-cols on desktop, 2-cols on tablet, stacked on mobile):**
  1. **Free Shipping:** Icon `truck` — "On orders over 500 EGP"
  2. **Easy Returns:** Icon `rotate-ccw` — "14-day return policy"
  3. **Secure Payment:** Icon `shield-check` — "100% secure checkout"
  4. **24/7 Support:** Icon `headphones` — "Contact us anytime"

### 4.4 Global E-Commerce Footer (`footer#footer` — ID: `16:7071`)
- **Dimensions:** 1920px wide × 484px tall. Dark charcoal / slate surface (`#101828` or `#1E2939`).
- **Sections:**
  - **Company Info:** FreshCart brand description ("FreshCart is your one-stop destination for quality products..."), address (`123 Commerce Street, New York, NY 10001`), phone, email.
  - **Shop Links:** All Products, Categories, Brands, Seasonal Deals, Organic Produce.
  - **Customer Service:** Your Account, Order History, Track Package, Shipping Policies, Returns & Refunds, FAQ.
  - **Payment & Trust:** Certified SSL badge, Visa, Mastercard, Cash on Delivery (COD) badge.
  - **Copyright Bar:** `"© 2026 FreshCart. All rights reserved."`

---

## 5. Screen Inventory & Flow Specifications

The document contains 17 core screens across all three viewports. Exact node IDs and dimensions are detailed below:

### 5.1 Home Page
- **Desktop Node:** ID `16:4856` | Dimensions: `1920.0px × 6446.0px`
- **Tablet Node:** ID `16:7342` | Dimensions: `1024.0px × 7519.0px`
- **Mobile Node:** ID `16:9742` | Dimensions: `390.0px × 23138.25px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `16:4857`): `1920.0px × 41.0px`
- **section.py-8** (ID: `16:4909`): `1920.0px × 144.0px`
- **div.container** (ID: `16:4955`): `1536.0px × 444.0px`
- **div.grid** (ID: `16:5039`): `1472.0px × 300.0px`
- **div.container** (ID: `16:5092`): `1536.0px × 3556.0px`
- **section.py-16** (ID: `16:6923`): `1920.0px × 634.75px`
- **div.bg-primary-50** (ID: `16:7033`): `1920.0px × 98.0px`
- **footer#footer** (ID: `16:7071`): `1920.0px × 484.25px`
- **div.relative** (ID: `16:7212`): `1920.0px × 400.0px`
- **Slider** (ID: `16:7255`): `1920.0px × 72.0px`

---

### 5.2 Product Details Page
- **Desktop Node:** ID `24:2340` | Dimensions: `1920.0px × 2566.25px`
- **Tablet Node:** ID `24:3176` | Dimensions: `1024.0px × 2609.0px`
- **Mobile Node:** ID `24:3897` | Dimensions: `390.0px × 4749.7998046875px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `24:2341`): `1920.0px × 41.0px`
- **Breadcrumb** (ID: `24:2392`): `1504.0px × 20.0px`
- **div.flex** (ID: `24:2421`): `1504.0px × 776.0px`
- **div.bg-white** (ID: `24:2571`): `1504.0px × 369.0px`
- **div.container** (ID: `24:2653`): `1536.0px × 482.0px`
- **div.bg-primary-50** (ID: `24:2910`): `1920.0px × 98.0px`
- **footer#footer** (ID: `24:2948`): `1920.0px × 484.25px`
- **header.sticky** (ID: `24:3093`): `1920.0px × 72.0px`

---

### 5.3 Sign up Page
- **Desktop Node:** ID `24:4988` | Dimensions: `1920.0px × 1838.25px`
- **Tablet Node:** ID `24:5437` | Dimensions: `1024.0px × 1881.0px`
- **Mobile Node:** ID `24:5849` | Dimensions: `390.0px × 3712.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `24:4989`): `1920.0px × 41.0px`
- **div.container** (ID: `24:5031`): `1280.0px × 1063.0px`
- **div.bg-primary-50** (ID: `24:5180`): `1920.0px × 98.0px`
- **footer#footer** (ID: `24:5219`): `1920.0px × 484.25px`
- **header.sticky** (ID: `24:5360`): `1920.0px × 72.0px`

---

### 5.4 Login Page
- **Desktop Node:** ID `24:6713` | Dimensions: `1920.0px × 1676.25px`
- **Tablet Node:** ID `24:7144` | Dimensions: `1024.0px × 1719.0px`
- **Mobile Node:** ID `24:7557` | Dimensions: `390.0px × 2750.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `24:6714`): `1920.0px × 41.0px`
- **div.grid** (ID: `24:6754`): `1280.0px × 853.0px`
- **div.bg-primary-50** (ID: `24:6873`): `1920.0px × 98.0px`
- **footer#footer** (ID: `24:6911`): `1920.0px × 484.25px`
- **header.sticky** (ID: `24:7053`): `1920.0px × 72.0px`

---

### 5.5 Cart Page
- **Desktop Node:** ID `38:3164` | Dimensions: `1920.0px × 1895.25px`
- **Tablet Node:** ID `38:3790` | Dimensions: `1024.0px × 1888.0px`
- **Mobile Node:** ID `38:4391` | Dimensions: `390.0px × 3995.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `38:3165`): `1920.0px × 41.0px`
- **div.bg-gray-50** (ID: `38:3204`): `1920.0px × 1201.5px`
- **div.bg-primary-50** (ID: `38:3517`): `1920.0px × 98.0px`
- **footer#footer** (ID: `38:3556`): `1920.0px × 484.25px`
- **header.sticky** (ID: `38:3698`): `1920.0px × 72.0px`

---

### 5.6 Checkout Page
- **Desktop Node:** ID `38:5629` | Dimensions: `1920.0px × 2275.25px`
- **Tablet Node:** ID `38:6212` | Dimensions: `1024.0px × 2318.0px`
- **Mobile Node:** ID `38:6777` | Dimensions: `390.0px × 4342.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `38:5630`): `1920.0px × 41.0px`
- **div.bg-gradient-to-b** (ID: `38:5669`): `1920.0px × 1580.0px`
- **div.bg-primary-50** (ID: `38:5946`): `1920.0px × 98.0px`
- **footer#footer** (ID: `38:5984`): `1920.0px × 484.25px`
- **header.sticky** (ID: `38:6127`): `1920.0px × 72.0px`

---

### 5.7 Orders Page
- **Desktop Node:** ID `38:8450` | Dimensions: `1920.0px × 2967.25px`
- **Tablet Node:** ID `38:9230` | Dimensions: `1024.0px × 3010.0px`
- **Mobile Node:** ID `38:9986` | Dimensions: `390.0px × 4635.75px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `38:8451`): `1920.0px × 41.0px`
- **div.container** (ID: `38:8490`): `1536.0px × 2268.0px`
- **div.bg-primary-50** (ID: `38:8966`): `1920.0px × 98.0px`
- **footer#footer** (ID: `38:9004`): `1920.0px × 484.25px`
- **header.sticky** (ID: `38:9147`): `1920.0px × 72.0px`

---

### 5.8 Products Search page
- **Desktop Node:** ID `38:12457` | Dimensions: `1920.0px × 2290.25px`
- **Tablet Node:** ID `38:13544` | Dimensions: `1024.0px × 2453.0px`
- **Mobile Node:** ID `38:14611` | Dimensions: `390.0px × 4997.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `38:12458`): `1920.0px × 41.0px`
- **div.min-h-screen** (ID: `38:12497`): `1920.0px × 1595.0px`
- **div.bg-primary-50** (ID: `38:13280`): `1920.0px × 98.0px`
- **footer#footer** (ID: `38:13318`): `1920.0px × 484.25px`
- **header.sticky** (ID: `38:13461`): `1920.0px × 72.0px`

---

### 5.9 Wishlist page
- **Desktop Node:** ID `38:16020` | Dimensions: `1920.0px × 1895.25px`
- **Tablet Node:** ID `38:16520` | Dimensions: `1024.0px × 1666.0px`
- **Mobile Node:** ID `38:17007` | Dimensions: `390.0px × 3448.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `38:16021`): `1920.0px × 41.0px`
- **div.min-h-screen** (ID: `38:16060`): `1920.0px × 1200.0px`
- **div.bg-primary-50** (ID: `38:16233`): `1920.0px × 98.0px`
- **footer#footer** (ID: `38:16271`): `1920.0px × 484.25px`
- **header.sticky** (ID: `38:16414`): `1920.0px × 72.0px`

---

### 5.10 Profile page
- **Desktop Node:** ID `51:4193` | Dimensions: `1920.0px × 2256.25px`
- **Tablet Node:** ID `51:4543` | Dimensions: `1024.0px × 2299.0px`
- **Mobile Node:** ID `51:4883` | Dimensions: `390.0px × 3669.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `51:4194`): `1920.0px × 41.0px`
- **div.min-h-screen** (ID: `51:4225`): `1920.0px × 1561.0px`
- **div.bg-primary-50** (ID: `51:4363`): `1920.0px × 98.0px`
- **footer#footer** (ID: `51:4397`): `1920.0px × 484.25px`
- **header.sticky** (ID: `51:4501`): `1920.0px × 72.0px`

---

### 5.11 Profile Page
- **Desktop Node:** ID `52:5730` | Dimensions: `1920.0px × 1895.25px`
- **Tablet Node:** ID `52:6015` | Dimensions: `1024.0px × 1378.0px`
- **Mobile Node:** ID `52:6290` | Dimensions: `390.0px × 2693.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `52:5731`): `1920.0px × 41.0px`
- **div.min-h-screen** (ID: `52:5762`): `1920.0px × 1200.0px`
- **div.bg-primary-50** (ID: `52:5835`): `1920.0px × 98.0px`
- **footer#footer** (ID: `52:5869`): `1920.0px × 484.25px`
- **header.sticky** (ID: `52:5973`): `1920.0px × 72.0px`

---

### 5.12 Brands Page
- **Desktop Node:** ID `52:7253` | Dimensions: `1920.0px × 3151.25px`
- **Tablet Node:** ID `52:7888` | Dimensions: `1024.0px × 2596.699951171875px`
- **Mobile Node:** ID `52:8513` | Dimensions: `390.0px × 7001.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `52:7254`): `1920.0px × 41.0px`
- **div.min-h-screen** (ID: `52:7285`): `1920.0px × 2456.0px`
- **div.bg-primary-50** (ID: `52:7705`): `1920.0px × 98.0px`
- **footer#footer** (ID: `52:7739`): `1920.0px × 484.25px`
- **header.sticky** (ID: `52:7843`): `1920.0px × 72.0px`

---

### 5.13 Categories Page
- **Desktop Node:** ID `52:9833` | Dimensions: `1920.0px × 1895.25px`
- **Tablet Node:** ID `52:10168` | Dimensions: `1024.0px × 1592.4100341796875px`
- **Mobile Node:** ID `52:10493` | Dimensions: `390.0px × 3460.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `52:9834`): `1920.0px × 41.0px`
- **div.min-h-screen** (ID: `52:9865`): `1920.0px × 1200.0px`
- **div.bg-primary-50** (ID: `52:9985`): `1920.0px × 98.0px`
- **footer#footer** (ID: `52:10019`): `1920.0px × 484.25px`
- **header.sticky** (ID: `52:10123`): `1920.0px × 72.0px`

---

### 5.14 Products Page
- **Desktop Node:** ID `54:13500` | Dimensions: `1920.0px × 4515.25px`
- **Tablet Node:** ID `54:15244` | Dimensions: `1024.0px × 4714.0px`
- **Mobile Node:** ID `54:16978` | Dimensions: `390.0px × 19025.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `54:13501`): `1920.0px × 41.0px`
- **div.min-h-screen** (ID: `54:13532`): `1920.0px × 3820.0px`
- **div.bg-primary-50** (ID: `54:15061`): `1920.0px × 98.0px`
- **footer#footer** (ID: `54:15095`): `1920.0px × 484.25px`
- **header.sticky** (ID: `54:15199`): `1920.0px × 72.0px`

---

### 5.15 Forgot Password  Page
- **Desktop Node:** ID `54:20254` | Dimensions: `1920.0px × 1424.25px`
- **Tablet Node:** ID `54:20557` | Dimensions: `1024.0px × 1467.0px`
- **Mobile Node:** ID `54:20850` | Dimensions: `390.0px × 2610.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `54:20255`): `1920.0px × 41.0px`
- **div.grid** (ID: `54:20286`): `1280.0px × 600.5px`
- **div.bg-primary-50** (ID: `54:20374`): `1920.0px × 98.0px`
- **footer#footer** (ID: `54:20408`): `1920.0px × 484.25px`
- **header.sticky** (ID: `54:20512`): `1920.0px × 72.0px`

---

### 5.16 Reset Verify Code
- **Desktop Node:** ID `54:22665` | Dimensions: `1920.0px × 1395.25px`
- **Tablet Node:** ID `54:22969` | Dimensions: `1024.0px × 1462.0px`
- **Mobile Node:** ID `54:23263` | Dimensions: `390.0px × 2605.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `54:22666`): `1920.0px × 41.0px`
- **div.grid** (ID: `54:22697`): `1280.0px × 571.0px`
- **div.bg-primary-50** (ID: `54:22786`): `1920.0px × 98.0px`
- **footer#footer** (ID: `54:22820`): `1920.0px × 484.25px`
- **header.sticky** (ID: `54:22924`): `1920.0px × 72.0px`

---

### 5.17 Reset Password
- **Desktop Node:** ID `54:23995` | Dimensions: `1920.0px × 1399.25px`
- **Tablet Node:** ID `54:24303` | Dimensions: `1024.0px × 1466.0px`
- **Mobile Node:** ID `54:24601` | Dimensions: `390.0px × 2609.0px`

#### Key Sections & Layout Structure
- **div.hidden** (ID: `54:23996`): `1920.0px × 41.0px`
- **div.grid** (ID: `54:24027`): `1280.0px × 576.0px`
- **div.bg-primary-50** (ID: `54:24120`): `1920.0px × 98.0px`
- **footer#footer** (ID: `54:24154`): `1920.0px × 484.25px`
- **header.sticky** (ID: `54:24258`): `1920.0px × 72.0px`

---

## 6. Implementation Guide for AI Coding Agents

When generating the front-end codebase for FreshCart:

1. **Framework & Styling:**
   - Use Next.js / React 19 with Tailwind CSS.
   - Configure Tailwind with the exact color hex codes (`primary: #16A34A`, `primary-light: #DCFCE7`, `amber-star: #FCC800`, `danger-red: #FB2C36`).
   - Import the `Exo` font family from Google Fonts with weights 500, 600, and 700.

2. **Currency & Locale:**
   - Format all monetary amounts with currency symbol `"EGP"` (e.g. `191 EGP` or `500 EGP`).
   - Threshold for free shipping logic: `>= 500 EGP`.

3. **Data Model Entities:**
   - `Product`: `{ id, title, category, price_egp, original_price_egp, rating, review_count, image_url, in_stock, description, specs }`
   - `Category`: `{ id, name, icon_slug, item_count, image_url }`
   - `CartItem`: `{ product_id, title, price_egp, quantity, subtotal_egp, image_url }`
   - `Order`: `{ order_id, date, status, items: [], total_egp, shipping_address }`
   - `Address`: `{ id, full_name, street, city, postal_code, phone, is_default }`

4. **Asset References:**
   - Downloaded screenshots for all 51 responsive frames are located in `/mnt/documents/screenshots/`.
   - Manifest mapping: refer to `figma-manifest.json` and `figma-frames.csv`.
