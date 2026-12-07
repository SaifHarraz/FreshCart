"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { cashOrderSchema } from "@/features/checkout/schemas/checkout.schema";
import type { ActionResult } from "@/types/action-result";
import { createCashOrder as createCashOrderService } from "../services/checkout.service";

export async function createCashOrder(cartId: string, values: unknown): Promise<ActionResult> {
  if (!cartId.trim()) return { success: false, message: "Your cart is not ready for checkout." };

  const parsed = cashOrderSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      fieldErrors: Object.fromEntries(
        parsed.error.issues.map(({ path, message }) => [path[0], message]),
      ),
    };
  }

  const token = (await cookies()).get("freshcart-token")?.value;
  if (!token) return { success: false, message: "Please sign in to place your order." };

  try {
    const { city, details, phone, postalCode } = parsed.data;
    const result = await createCashOrderService(token, cartId, {
      city,
      details,
      phone,
      ...(postalCode ? { postalCode } : {}),
    });
    revalidatePath("/orders");
    revalidatePath("/cart");
    return { success: true, message: result.message ?? "Your cash order was placed successfully." };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to place your order. Please try again." };
  }
}
