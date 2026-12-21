"use server";

import { getUserId } from "@/lib/server-utils/get-api-token";
import { getUserOrders as getUserOrdersService } from "../services/orders.service";
import type { ApiOrder } from "../types/order.types";

export async function getUserOrders(): Promise<ApiOrder[]> {
  const userId = await getUserId();
  if (!userId) return [];
  return getUserOrdersService(userId);
}
