import type { ListingResponse } from "@/types/listing";

export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export type SubcategoriesResponse = ListingResponse<Subcategory>;
export type SubcategoryCardProps = { subcategory: Subcategory };
export type SubcategoryGridProps = { subcategories: Subcategory[] };
export type SubcategoriesPageProps = { params: Promise<{ id: string }> };
