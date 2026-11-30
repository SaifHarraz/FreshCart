import type { Product } from "@/features/products/types/product.types";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type AccountContentHeadingProps = {
  title: string;
  description?: ReactNode;
  icon: LucideIcon;
  action?: React.ReactNode;
};

export type AccountNavigationProps = { active: "addresses" | "settings" };
export type AccountProductImageProps = { src: string; alt: string; className?: string };

export type AccountProduct = Pick<
  Product,
  "_id" | "title" | "imageCover" | "price" | "priceAfterDiscount"
> & {
  sku?: string;
  quantity?: number;
  inStock?: boolean;
  categoryName?: string;
};

export type CartPageProps = {
  items: AccountProduct[];
};

export type CheckoutPageProps = {
  items: AccountProduct[];
  addresses: SavedAddress[];
  cartId?: string;
};

export type OrderSummaryProps = {
  items: AccountProduct[];
  subtotal: number;
  shippingLabel?: string;
};

export type OrderStatus = "Processing" | "On the way" | "Delivered" | "Cancelled";

export type OrderItem = {
  id: string;
  title: string;
  imageCover: string;
  quantity: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  placedAt: string;
  status: OrderStatus;
  city: string;
  address: string;
  phone: string;
  items: OrderItem[];
  subtotal: number;
  expanded?: boolean;
};

export type OrdersPageProps = {
  orders: Order[];
};

export type OrderCardProps = { order: Order };

export type WishlistProduct = AccountProduct & {
  categoryName: string;
};

export type WishlistPageProps = {
  items: WishlistProduct[];
};

export type SavedAddress = {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  isDefault?: boolean;
};

export type AddressesPageProps = {
  addresses: SavedAddress[];
};

export type AccountProfile = {
  name?: string;
  email?: string;
  phone?: string;
  userId?: string;
  role?: string;
};

export type ProfileSettingsPageProps = {
  profile: AccountProfile;
};
