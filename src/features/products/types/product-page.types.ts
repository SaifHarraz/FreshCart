import type { Product } from "./product.types";
export interface ProductsResultsCountProps {
  total: number;
}

export interface ProductGalleryProps {
  product: Pick<Product, "title" | "imageCover" | "images">;
}
export interface ProductInfoProps {
  product: Pick<
    Product,
    | "title"
    | "description"
    | "price"
    | "priceAfterDiscount"
    | "quantity"
    | "ratingsAverage"
    | "ratingsQuantity" 
    | "category"
    | "brand"
    | "_id"
  >;
}
export interface ProductBreadcrumbProps {
  product: Pick<Product, "title" | "category" | "subcategory">;
}
export type ProductCardProps = { product: Product; compactAction?: boolean };
export type ProductsContentProps = { searchParams: Promise<{ page?: string }> };
export type ProductsPaginationProps = {
  currentPage: number;
  totalPages: number;
  getPageHref: (page: number) => string;
};
export type ProductPageProps = { params: Promise<{ id: string }> };
