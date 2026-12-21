
import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ActiveFilterChipsProps } from "@/features/search/types/search-filters.types";

export default function ActiveFilterChips({
  filters,
  onRemove,
  onClearAll,
}: ActiveFilterChipsProps) {
  if (filters.length === 0) return null;

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      {filters.map((filter) => (
        <Badge
          key={filter.id}
          variant="outline"
          className="h-8 max-w-full gap-2 whitespace-normal break-words rounded-full border-gray-300 bg-white py-1 pr-2 pl-3 text-sm font-normal text-gray-700">
          {filter.label}

          <button
            type="button"
            aria-label={`Remove ${filter.label} filter`}
            onClick={() => onRemove(filter.id)}
            className="rounded-full cursor-pointer p-0.5 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700"
          >
            <X className="size-3.5" />
          </button>
        </Badge>
      ))}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onClearAll}
        className="h-8 shrink-0 whitespace-nowrap px-2 text-sm font-medium text-[#16A34A] hover:text-[#15803D]"
      >
        Clear All
      </Button>
    </div>
  );
}
