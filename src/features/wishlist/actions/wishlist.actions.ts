"use server";
import { getApiToken } from "@/lib/server-utils/get-api-token";
import type { WishlistMutationResponse, WishlistResponse } from "../types/wishlist.types";
const base = "https://ecommerce.routemisr.com/api/v1/wishlist";
async function request<T extends { status: "success"; message?: string }>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getApiToken();
  if (!token) throw new Error("Please sign in to use your wishlist.");
  const response = await fetch(path, { ...init, headers: { token, "Content-Type": "application/json", ...init.headers }, cache: "no-store" });
  const data = await response.json() as T;
  if (!response.ok || data.status !== "success") throw new Error(data.message ?? "Wishlist request failed.");
  return data;
}
export async function getWishlist(): Promise<WishlistResponse> { return request<WishlistResponse>(base); }
export async function addWishlistProduct(productId: string): Promise<WishlistMutationResponse> { return request<WishlistMutationResponse>(base, { method: "POST", body: JSON.stringify({ productId }) }); }
export async function removeWishlistProduct(productId: string): Promise<WishlistMutationResponse> { return request<WishlistMutationResponse>(`${base}/${encodeURIComponent(productId)}`, { method: "DELETE" }); }
