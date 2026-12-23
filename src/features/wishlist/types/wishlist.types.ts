import type { Product } from "@/features/products/types/product.types";

export type WishlistResponse = { status: "success"; count: number; data: Product[] };
export type WishlistMutationResponse = { status: "success"; message: string; data: string[] };
export type WishlistPageProps = {
  products: Product[];
  apiTokenAvailable: boolean;
};