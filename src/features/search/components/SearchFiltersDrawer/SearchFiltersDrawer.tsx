"use client";

import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  emptyFilters,
  type SearchFilters,
  type SearchFiltersDrawerProps,
} from "@/features/search/types/search-filters.types";
import { searchFiltersSchema } from "../../schema/search-filters.schema";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";

export default function SearchFiltersDrawer({
  open,
  onOpenChange,
  categories,
  brands,
  initialFilters,
  onApply,
}: SearchFiltersDrawerProps) {
  const {
    control,
    handleSubmit,
    reset,
  } = useForm<SearchFilters>({
    resolver: zodResolver(searchFiltersSchema),
    defaultValues: initialFilters,
  });

  const [isMobile, setIsMobile] = useState(false);

  // Keep form values synchronized with the applied filters.
  useEffect(() => {
    if (open) {
      reset(initialFilters);
    }
  }, [open, initialFilters, reset]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const updateViewport = () => setIsMobile(mediaQuery.matches);

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  function handleApply(values: SearchFilters) {
    try {
      onApply({
        ...values,
        category: values.category === "all-categories" ? "" : values.category,
        brand: values.brand === "all-brands" ? "" : values.brand,
      });
      onOpenChange(false);
      showFormResultToast({ success: true, message: "Your search filters have been applied." }, { success: "Filters applied", error: "Could not apply filters", successFallback: "Your search filters have been applied.", errorFallback: "Unable to apply filters. Please try again." });
    } catch (error) {
      showFormResultToast({ success: false, message: error instanceof Error ? error.message : undefined }, { success: "Filters applied", error: "Could not apply filters", successFallback: "Your search filters have been applied.", errorFallback: "Unable to apply filters. Please try again." });
    }
  }

  function handleReset() {
    reset(emptyFilters);
  }

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      swipeDirection={isMobile ? "down" : "left"}
      snapPoints={isMobile ? [0.5, 0.9] : undefined}
      showSwipeHandle={isMobile}
    >
      <DrawerContent
        className={
          isMobile
            ? "h-auto max-h-[90dvh] w-full"
            : "h-full w-100 max-w-[90vw]"
        }
      >
        <form
          onSubmit={handleSubmit(handleApply, (errors) => showValidationToast(errors, "Could not apply filters"))}
          className="flex min-h-0 flex-1 flex-col"
        >
          <DrawerHeader className="border-b px-6 pb-4 text-left">
            <DrawerTitle className="text-xl">Filters</DrawerTitle>
            <DrawerDescription>
              Refine your search to find exactly what you need.
            </DrawerDescription>
          </DrawerHeader>

          <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
            <FieldGroup className="gap-6">
            <section className="space-y-3">
              <h3 className="font-semibold text-gray-700">Price range</h3>
              <div className="grid grid-cols-2 gap-3">
                {(["minPrice", "maxPrice"] as const).map((name) => <Controller key={name} name={name} control={control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-1"><FieldLabel htmlFor={name} className="sr-only">{name === "minPrice" ? "Minimum price" : "Maximum price"}</FieldLabel><Input {...field} id={name} type="number" min="0" step="any" placeholder={name === "minPrice" ? "Min price" : "Max price"} className="h-11 w-full min-w-0 rounded-lg border px-3 outline-none transition-none focus:border-[#16A34A] focus-visible:border-[#16A34A] focus-visible:ring-0" aria-invalid={fieldState.invalid}/><FieldError errors={[fieldState.error]} reserveSpace={false}/></Field>}/>)}
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="font-semibold text-gray-700">Category</h3>
              <Controller name="category" control={control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-1"><FieldLabel htmlFor="category-filter" className="sr-only">Category</FieldLabel><Select items={[{ value: "all-categories", label: "All categories" }, ...categories.map(({ _id, name }) => ({ value: _id, label: name }))]} value={field.value || null} onValueChange={(value) => field.onChange(value ?? "")}><SelectTrigger id="category-filter" aria-invalid={fieldState.invalid} className="h-11 w-full cursor-pointer rounded-lg border bg-white px-3 focus:border-[#16A34A]"><SelectValue placeholder="All categories"/></SelectTrigger><SelectContent><SelectItem value="all-categories">All categories</SelectItem>{categories.map((category) => <SelectItem key={category._id} value={category._id}>{category.name}</SelectItem>)}</SelectContent></Select><FieldError errors={[fieldState.error]} reserveSpace={false}/></Field>}/>
            </section>

            <section className="space-y-3">
              <h3 className="font-semibold text-gray-700">Brand</h3>
              <Controller name="brand" control={control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-1"><FieldLabel htmlFor="brand-filter" className="sr-only">Brand</FieldLabel><Select value={field.value || null} onValueChange={(value) => field.onChange(value ?? "")}><SelectTrigger id="brand-filter" aria-invalid={fieldState.invalid} className="h-11 w-full cursor-pointer rounded-lg border bg-white px-3 focus:border-[#16A34A]"><SelectValue placeholder="All brands"/></SelectTrigger><SelectContent><SelectItem value="all-brands">All brands</SelectItem>{brands.map((brand) => <SelectItem key={brand._id} value={brand._id}>{brand.name}</SelectItem>)}</SelectContent></Select><FieldError errors={[fieldState.error]} reserveSpace={false}/></Field>}/>
            </section>
            </FieldGroup>
          </div>

          <DrawerFooter className="flex-row border-t px-6 py-4">
            <button
              type="button"
              onClick={handleReset}
              className="h-11 flex-1 cursor-pointer rounded-lg border font-medium"
            >
              Reset
            </button>

            <button
              type="submit"
              className="h-11 flex-1 cursor-pointer rounded-lg bg-[#16A34A] font-semibold text-white hover:bg-[#15803D]"
            >
              Apply Filters
            </button>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
