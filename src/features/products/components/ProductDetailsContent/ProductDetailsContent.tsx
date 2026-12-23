import { notFound } from "next/navigation";
import ProductGallery from "@/features/products/components/ProductGallery/ProductGallery";
import ProductInfo from "@/features/products/components/ProductInfo/ProductInfo";
import ProductBreadcrumb from "@/features/products/components/ProductBreadcrumb/ProductBreadcrumb";
import ProductTabs from "@/features/products/components/ProductTabs/ProductTabs";
import YouMayAlsoLike from "../YouMayAlsoLike/YouMayAlsoLike";
import {
  getProductById,
  getProductReviews,
  getProducts,
} from "@/features/products/services/products.service";

import { selectRelatedProducts } from "@/features/products/utils/related-products.utils";
import type { ProductPageProps } from "@/features/products/types/product-page.types";

export default async function ProductContent({ params }: ProductPageProps) {
  const { id } = await params;

  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const [reviewsResponse, categoryProductsResponse] = await Promise.all([
    getProductReviews(id),
    getProducts({
      category: product.category._id,
    }),
  ]);

  const relatedProducts = selectRelatedProducts(
    product,
    categoryProductsResponse.data,
  );
  return (
    <>
      <div className="mb-4">
        <ProductBreadcrumb product={product} />
      </div>

      <div className="grid min-w-0 w-full grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,376px)_minmax(0,1fr)] lg:gap-8">
        <div className="w-full min-w-0">
          <ProductGallery product={product} />
        </div>
        <div className="w-full min-w-0">
          <ProductInfo product={product} />
        </div>
      </div>
      <div className="w-full min-w-0">
        <ProductTabs product={product} reviewsResponse={reviewsResponse} />
      </div>
      <div className="w-full min-w-0">
        <YouMayAlsoLike products={relatedProducts} />
      </div>
    </>
  );
}
