import type { HeaderNavItem, HeaderLink } from "./types";

export const headerConfig = {
  shippingMessage: "Free Shipping on Orders 500 EGP",
  announcementMessage: "New Arrivals Daily",
  phone: "+1 (800) 123-4567",
  email: "support@freshcart.com",
  supportHref: "/contact",
};

export const navigationItems: HeaderNavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Shop",
    href: "/products",
  },
  {
    label: "Categories",
    href: "/categories",
    children: [
      {
        label: "All Categories",
        href: "/categories",
      },
    ],
  },
  {
    label: "Brands",
    href: "/brands",
  },
];

export const accountLinks: HeaderLink[] = [
  { label: "My Profile", href: "/profile" },
  { label: "My Orders", href: "/orders" },
  { label: "My Wishlist", href: "/wishlist" },
  { label: "Addresses", href: "/profile/addresses" },
  { label: "Settings", href: "/profile/settings" },
];
