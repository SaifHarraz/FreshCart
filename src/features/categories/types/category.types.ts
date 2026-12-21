export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export type CategoriesResponse = { data: Category[] };
export type CategoryCardProps = { category: Category };
export type CategoryListingCardProps = CategoryCardProps;
export type CategoryGridProps = { categories: Category[] };
