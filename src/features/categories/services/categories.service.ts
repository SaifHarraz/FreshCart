import type { CategoriesResponse, Category } from "../types/category.types";

const CATEGORIES_API_URL =
  "https://ecommerce.routemisr.com/api/v1/categories";

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(CATEGORIES_API_URL, {
    next: {
      revalidate: 60*60*24*7*30,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  const result: CategoriesResponse = await response.json();

  return result.data;
}
