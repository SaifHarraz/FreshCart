
import type { GetProductsParams } from "@/features/products/types/product-query.types";
import type { SearchPageSearchParams } from "../types/search-page.types";

export function parseSearchParamNumber(
  value?: string
): number | undefined {
  if (!value?.trim()) return undefined;

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : undefined;
}

export function parseSearchParams(
  params: SearchPageSearchParams
): GetProductsParams {
  const keyword = params.keyword?.trim();
  const minPrice = parseSearchParamNumber(params.minPrice);
  const maxPrice = parseSearchParamNumber(params.maxPrice);
  const page = parseSearchParamNumber(params.page);

  return {
    ...(keyword && { keyword }),
    ...(params.sort && { sort: params.sort }),
    ...(params.brand && { brand: params.brand }),
    ...(params.category && { category: params.category }),
    ...(minPrice !== undefined && { minPrice }),
    ...(maxPrice !== undefined && { maxPrice }),
    ...(page !== undefined && { page }),
  };
}
