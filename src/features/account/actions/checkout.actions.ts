"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { apiRequest, ApiRequestError, getApiMessage } from "@/lib/api/api-client";
import { cashOrderSchema } from "../schemas/checkout.schema";
import type { AccountActionResult } from "../schemas/account.schemas";

export async function createCashOrder(
  cartId: string,
  values: unknown,
): Promise<AccountActionResult> {
  if (!cartId.trim()) return { success: false, message: "Your cart is not ready for checkout." };
  const parsed = cashOrderSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      fieldErrors: Object.fromEntries(parsed.error.issues.flatMap((issue) => {
        const key = issue.path[0];
        return typeof key === "string" ? [[key, issue.message]] : [];
      })),
    };
  }

  const token = (await cookies()).get("freshcart-token")?.value;
  if (!token) return { success: false, message: "Please sign in to place your order." };

  try {
    const { city, details, phone, postalCode } = parsed.data;
    const payload = await apiRequest(`/orders/${encodeURIComponent(cartId)}`, {
      method: "POST",
      version: 2,
      token,
      body: {
        shippingAddress: {
          details,
          phone,
          city,
          ...(postalCode ? { postalCode } : {}),
        },
      },
    });
    revalidatePath("/orders");
    revalidatePath("/cart");
    return { success: true, message: getApiMessage(payload, "Your cash order was placed successfully.") };
  } catch (error) {
    if (error instanceof ApiRequestError) {
      return { success: false, message: error.message, fieldErrors: error.fieldErrors };
    }
    return { success: false, message: "Unable to place your order. Please try again." };
  }
}
