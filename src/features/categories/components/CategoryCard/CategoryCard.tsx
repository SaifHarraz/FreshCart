import Image from "next/image";
import Link from "next/link";
import type { CategoryCardProps } from "../../types/category.types";

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category._id}/subcategories`}
      className="group rounded-lg bg-white p-4 category-card-shadow hover:-translate-y-1" >
      <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-50">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="80px"
          unoptimized
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <h3 className="text-center text-sm leading-5 font-medium text-gray-900 transition-colors group-hover:text-[#16A34A]">
        {category.name}
      </h3>
    </Link>
  );
}
