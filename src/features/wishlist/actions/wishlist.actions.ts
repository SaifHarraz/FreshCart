"use server";

import { getApiToken } from "@/lib/server-utils/get-api-token";
import type {
  WishlistResponse,
  WishlistMutationResponse,
} from "@/features/wishlist/types/wishlist.types";
const WISHLIST_API_URL =
  "https://ecommerce.routemisr.com/api/v1/wishlist";

export async function getWishlist(): Promise<WishlistResponse | null> {
  const token = await getApiToken();

  if (!token) return null;

  const response = await fetch(WISHLIST_API_URL, {
    headers: { token },
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok || data.status !== "success") {
    throw new Error(data.message || "Could not load wishlist.");
  }

  return data;
}

async function updateWishlist(
  url: string,
  method: string,
  body?: object,
): Promise<WishlistMutationResponse>  {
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
    throw new Error(data.message || "Wishlist request failed.");
  }

  return data;
}

export async function addWishlistProduct(productId: string) {
  return updateWishlist(WISHLIST_API_URL, "POST", { productId });
}

export async function removeWishlistProduct(productId: string) {
  return updateWishlist(
    `${WISHLIST_API_URL}/${encodeURIComponent(productId)}`,
    "DELETE",
  );
}