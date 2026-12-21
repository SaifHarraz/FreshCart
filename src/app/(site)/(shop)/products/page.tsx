import { Suspense } from "react";

import ProductPageHeader from "@/features/products/components/ProductPageHeader/ProductPageHeader";
import ProductsGridContent from "@/features/products/components/ProductsGridContent/ProductsGridContent";
import PageLoader from "@/components/shared/PageLoader";

type ProductsPageProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default function Page({ searchParams }: ProductsPageProps) {
  return (
    <>
      <ProductPageHeader />

      <Suspense fallback={<PageLoader label="Loading products..." />}>
        <ProductsGridContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
