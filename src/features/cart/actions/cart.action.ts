"use server";

import { updateTag } from "next/cache";
import { getApiToken, getUserId } from "@/lib/server-utils/get-api-token";
import type { CartResponse } from "../types/cart.types";

const CART_API_URL = "https://ecommerce.routemisr.com/api/v2/cart";

export async function getCartUser(): Promise<CartResponse | null> {
  const token = await getApiToken();
  if (!token) return null;

  const response = await fetch(CART_API_URL, {
    headers: { token },
    // Cart contents can change outside the app during online checkout.
    // Always read the API on refresh so a cached pre-payment cart is not restored.
    cache: "no-store",
  });
  const cart: CartResponse = await response.json();

  if (!response.ok || cart.status !== "success") {
    throw new Error(cart.message || "Could not load cart.");
  }

  return cart;
}

async function sendCartRequest(
  url: string,
  method: string,
  body?: unknown,
): Promise<CartResponse> {
  const token = await getApiToken();
  if (!token) throw new Error("Please sign in to use your cart.");

  const userId = await getUserId();
  const requestOptions: RequestInit = {
    method,
    headers: { token, "Content-Type": "application/json" },
  };

  if (body !== undefined) {
    requestOptions.body = JSON.stringify(body);
  }

  const response = await fetch(url, requestOptions);
  const cart: CartResponse = await response.json();

  if (!response.ok || cart.status !== "success") {
    throw new Error(cart.message || "Cart request failed.");
  }

  if (userId) updateTag(`user-cart:${userId}`);
  return cart;
}

export async function addToCart(productId: string) {
  return sendCartRequest(CART_API_URL, "POST", { productId });
}

export async function removeFromCart(productId: string) {
  const url = `${CART_API_URL}/${encodeURIComponent(productId)}`;
  return sendCartRequest(url, "DELETE");
}

export async function updateProductQuantity(productId: string, count: number) {
  if (count <= 0) return removeFromCart(productId);

  const url = `${CART_API_URL}/${encodeURIComponent(productId)}`;
  return sendCartRequest(url, "PUT", { count });
}

export async function clearCart() {
  return sendCartRequest(CART_API_URL, "DELETE");
}
