import { Suspense } from "react";

import SubcategoryPageSkeleton from "@/features/subcategories/components/SubcategoryPageSkeleton/SubcategoryPageSkeleton";
import SubcategoryContent from "@/features/subcategories/components/SubcategoryContent/SubcategoryContent";
import type { SubcategoriesPageProps } from "@/features/subcategories/types/subcategory.types";
import SubcategoryPageHeader from "@/features/subcategories/components/SubcategoryPageHeader/SubcategoryPageHeader";

export default function SubcategoriesPage({
  params,
}: SubcategoriesPageProps) {
  return (
    <>
      <SubcategoryPageHeader />

      <main className="mx-auto min-h-150 w-full max-w-screen-2xl px-4 py-6 md:py-9">
        <Suspense fallback={<SubcategoryPageSkeleton />}>
          <SubcategoryContent params={params} />
        </Suspense>
      </main>
    </>
  );
}
