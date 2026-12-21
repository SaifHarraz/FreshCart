import type { Address } from "@/features/addresses/types/address.types";
import type { CartResponse } from "@/features/cart/types/cart.types";
import type { z } from "zod";
import type { checkoutSchema } from "../schemas/checkout.schema";

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export type CheckoutPageProps = {
  cart: CartResponse | null;
  addresses: Address[];
};
