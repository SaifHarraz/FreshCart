import type { AccountProduct } from "@/features/checkout/types/checkout.types";

export type WishlistProduct = AccountProduct & { categoryName: string };
export type WishlistPageProps = { items: WishlistProduct[] };
