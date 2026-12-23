import Link from "next/link";
import { ChevronRight } from "lucide-react";

import type { HomeSectionHeaderProps } from "../../types/home-section-header.types";

export default function HomeSectionHeader({
  title,
  action,
}: HomeSectionHeaderProps) {
  return (
    <div className="flex w-full min-w-0 flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <span className="h-8 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-emerald-500 to-emerald-700" />

        <h2 className="min-w-0 break-words text-2xl leading-8 font-bold text-gray-800 sm:text-3xl sm:leading-9">
          {title}
        </h2>
      </div>

      {action && (
        <Link
          href={action.href}
          className="inline-flex max-w-full shrink-0 items-center text-sm font-medium text-[#16A34A] sm:text-base"
        >
          {action.label}
          <ChevronRight className="ml-2 size-5 shrink-0" />
        </Link>
      )}
    </div>
  );
}