import { Suspense } from "react";

import ProductDetailsSkeleton from "@/features/products/components/ProductDetailsSkeleton/ProductDetailsSkeleton";
import ProductContent from "@/features/products/components/ProductDetailsContent/ProductDetailsContent";
import type { ProductPageProps } from "@/features/products/types/product-page.types";

export default function ProductPage({
  params,
}: ProductPageProps) {
  return (
    <main className="mx-auto w-full max-w-screen-2xl px-4 py-8">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
      
    </main>
  );
}
