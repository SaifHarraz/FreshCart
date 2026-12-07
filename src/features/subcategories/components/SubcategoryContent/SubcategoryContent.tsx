import SubcategoryGrid from "../SubcategoryGrid/SubcategoryGrid";
import type { SubcategoriesPageProps } from "../../types/subcategory.types";
import { getSubcategories } from "../../services/subcategories.service";

export default async function SubcategoryContent({
  params,
}: SubcategoriesPageProps) {
  const { id } = await params;

  const subcategories = await getSubcategories(id);

  return <SubcategoryGrid subcategories={subcategories} />;
}
