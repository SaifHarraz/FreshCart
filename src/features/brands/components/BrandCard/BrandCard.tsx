import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BrandCardProps } from "../../types/brand.types";

export default function BrandCard({ name, logo ,id}: BrandCardProps) {
  return (
    <Link
      href={`/search?brand=${encodeURIComponent(id)}`}
      aria-label={`View products from ${name}`}
      className="
        group flex h-56.25 flex-col items-center
        rounded-2xl border border-gray-100 bg-white p-4
        shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)]
        transition duration-200 hover:-translate-y-1
        hover:shadow-[0_4px_8px_0_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.08)]
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-violet-600
        md:h-[202.67px] md:p-5
        xl:h-72
      "
    >
      <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-gray-50 p-3 sm:size-28 md:size-[106.67px] xl:size-48">
        <Image
          src={logo}
          alt={`${name} logo`}
          fill
          sizes="(max-width: 767px) 137px, (max-width: 1279px) 107px, 192px"
          className="object-contain p-4"
        />
      </div>

      <h2 className="mt-3 w-full truncate text-center text-sm leading-5 font-semibold text-gray-900">
        {name}
      </h2>

      <span
        className="
          mt-1.5 flex items-center justify-center gap-1
          text-xs leading-4 font-medium text-violet-600
          opacity-0 transition-opacity duration-200
          group-hover:opacity-100
          group-focus-visible:opacity-100
        "
      >
        View Products
        <ArrowRight className="size-3" />
      </span>
    </Link>
  );
}
