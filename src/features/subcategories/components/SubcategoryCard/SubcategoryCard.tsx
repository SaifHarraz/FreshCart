
import type { Subcategory } from "../../types/subcategory.types";

interface SubcategoryCardProps {
  subcategory: Subcategory;
}

export default function SubcategoryCard({
  subcategory,
}: SubcategoryCardProps) {
  return (
    <div className="fc-browse-card group flex min-h-30 cursor-pointer items-center justify-center p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-lg font-semibold text-[#1F2937] transition-colors duration-300 group-hover:text-[#16A34A]">
        {subcategory.name}
      </h3>
    </div>
  );
}
