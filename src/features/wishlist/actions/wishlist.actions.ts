"use server";

import { getApiToken } from "@/lib/server-utils/get-api-token";

const WISHLIST_API_URL =
  "https://ecommerce.routemisr.com/api/v1/wishlist";

export async function getWishlist() {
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
) {
  const token = await getApiToken();

  if (!token) {
    throw new Error("No API token found. Please connect your store account.");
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