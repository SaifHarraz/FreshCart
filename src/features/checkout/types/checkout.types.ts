import type { Product } from "@/features/products/types/product.types";
import type { SavedAddress } from "@/features/addresses/types/address.types";
import type { z } from "zod";
import type { checkoutSchema } from "../schemas/checkout.schema";

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export type AccountProduct = Pick<Product, "_id" | "title" | "imageCover" | "price" | "priceAfterDiscount"> & {
  sku?: string;
  quantity?: number;
  inStock?: boolean;
  categoryName?: string;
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
