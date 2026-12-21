
import Link from "next/link";
import { Search } from "lucide-react";

import type { SearchPageHeaderProps } from "../../types/search-page.types";

export default function SearchPageHeader({
  keyword,
  total,
  brandName,
  categoryName,
}: SearchPageHeaderProps) {
  const context = [
    brandName && `Brand: ${brandName}`,
    categoryName && `Category: ${categoryName}`,
  ].filter(Boolean);

  const title = keyword
    ? `Results for "${keyword}"`
    : brandName && categoryName
      ? `${brandName} · ${categoryName}`
      : brandName
        ? `${brandName} Products`
        : categoryName
          ? `${categoryName} Products`
          : "All Products";

  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="mx-auto w-full max-w-screen-2xl px-4 py-8 md:py-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-gray-500"
        >
          <Link href="/" className="hover:text-[#16A34A]">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-800">Search</span>
        </nav>

        <div className="mt-6 flex items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-50">
            <Search className="size-6 text-[#16A34A]" />
          </div>

          <div className="min-w-0">
            <h1 className="text-2xl leading-8 font-bold text-gray-900">
              {title}
            </h1>

            {keyword && context.length > 0 && (
              <p className="mt-1 text-sm text-gray-500">
                {context.join(" · ")}
              </p>
            )}

            <p className="mt-1 text-sm text-gray-500">
              {total === 0 ? "No products found" : `Found ${total} products`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
