import type { Product } from "./product.types";
import type {
  ProductReviewsResponse,
} from "./product-reviews.types";

export interface ProductTabsProps {
  product: Product;
  reviewsResponse: ProductReviewsResponse;
}
