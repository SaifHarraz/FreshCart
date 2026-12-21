import type { ApiOrder } from "../types/order.types";

const ORDERS_API_URL = "https://ecommerce.routemisr.com/api/v1/orders/user";

export async function getUserOrders(userId: string): Promise<ApiOrder[]> {
  const response = await fetch(`${ORDERS_API_URL}/${encodeURIComponent(userId)}`, { cache: "no-store" });
  const data: ApiOrder[] = await response.json();
  if (!response.ok) throw new Error("Unable to load your orders.");
  return data;
}
