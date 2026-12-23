"use server";

import { getApiToken } from "@/lib/server-utils/get-api-token";
import type { CartResponse } from "@/features/cart/types/cart.types";
const CART_API_URL = "https://ecommerce.routemisr.com/api/v2/cart";

export async function getCartUser(): Promise<CartResponse | null> {
  const token = await getApiToken();

  if (!token) return null;

  const response = await fetch(CART_API_URL, {
    headers: { token },
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok || data.status !== "success") {
    throw new Error(data.message || "Could not load cart.");
  }

  return data;
}

async function updateCart(
  url: string,
  method: string,
  body?: object,
):Promise<CartResponse>  {
  const token = await getApiToken();

  if (!token) {
  throw new Error(
    "Your account is not connected to the store API. Please sign in with your store account.",
  );
}

  const response = await fetch(url, {
    method,
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok || data.status !== "success") {
    throw new Error(data.message || "Cart request failed.");
  }

  return data;
}

export async function addToCart(productId: string) {
  return updateCart(CART_API_URL, "POST", { productId });
}

export async function removeFromCart(productId: string) {
  return updateCart(
    `${CART_API_URL}/${encodeURIComponent(productId)}`,
    "DELETE",
  );
}

export async function updateProductQuantity(
  productId: string,
  count: number,
) {
  if (count <= 0) return removeFromCart(productId);

  return updateCart(
    `${CART_API_URL}/${encodeURIComponent(productId)}`,
    "PUT",
    { count },
  );
}

export async function clearCart() {
  return updateCart(CART_API_URL, "DELETE");
}