import { ProductsResultsCountProps } from "../../types/product-page.types";

export default function ProductsResultsCount({
  total,
}: ProductsResultsCountProps) {
  return (
    <p className="text-sm leading-5 text-gray-500">
      Showing {total} products
    </p>
  );
}