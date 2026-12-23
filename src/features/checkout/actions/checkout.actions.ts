"use server";

import { revalidatePath  } from "next/cache";
import { getApiToken } from "@/lib/server-utils/get-api-token";
import { checkoutSchema } from "@/features/checkout/schemas/checkout.schema";
import type { CheckoutFormValues } from "@/features/checkout/types/checkout.types";
import { placeOrder as placeOrderService } from "../services/checkout.service";

export async function placeOrder(cartId: string, values: CheckoutFormValues) {
  const parsed = checkoutSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, message: "Please check your address details.", fieldErrors: Object.fromEntries(parsed.error.issues.map(({ path, message }) => [path[0], message])) };
  }

  const token = await getApiToken();
if (!token) {
  return {
    success: false,
    message: "No API token found. Please connect your store account.",
  };
}
  try {
    const result = await placeOrderService(token, cartId, parsed.data);
    if (parsed.data.paymentMethod === "cash") {
      revalidatePath("/orders");
      revalidatePath("/cart");
    }
    return { success: true, message: result.message, url: result.session?.url };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to place your order." };
  }
}
