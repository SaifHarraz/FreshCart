"use server";

import { getToken } from "@/lib/server-utils/get-api-token";
import { getUserOrders as getUserOrdersService } from "../services/orders.service";

export async function getUserOrders() {
  const token = await getToken();

  if (!token?.ApiToken) return [];

  return getUserOrdersService(token.user.id);
}