"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { searchQuerySchema, type SearchQueryValues } from "@/features/search/schema/search-query.schema";
import { toast } from "@/components/ui/toast";
import type { SearchInputProps } from "./types";

export default function SearchInput({ initialValue, onSearch }: SearchInputProps) {
  const form = useForm<SearchQueryValues>({
    resolver: zodResolver(searchQuerySchema),
    defaultValues: { query: initialValue },
  });

  function onSubmit(values: SearchQueryValues) {
    try {
      onSearch?.(values.query);
      toast.add({ title: "Search submitted", description: values.query.trim() ? `Showing results for “${values.query.trim()}”.` : "Showing all products.", type: "success" });
    } catch (error) {
      toast.add({ title: "Search failed", description: error instanceof Error ? error.message : "Unable to search products. Please try again.", type: "error" });
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit, (errors) => toast.add({ title: "Search failed", description: errors[Object.keys(errors)[0] as keyof typeof errors]?.message ?? "Please check the highlighted fields and try again.", type: "error" }))} className="hidden max-w-2xl flex-1 lg:flex" role="search">
      <Controller name="query" control={form.control} render={({ field }) => (
        <Field className="w-full gap-0">
          <label htmlFor="navbar-search" className="sr-only">Search products</label>
          <div className="relative w-full">
            <Input
              {...field}
              id="navbar-search"
              type="search"
              placeholder="Search for products, brands and more..."
              aria-label="Search products"
              className="w-full rounded-full border border-gray-200 bg-gray-50/50 py-3 pr-14 pl-5 text-sm transition-all placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:outline-none"
            />
            <Button type="submit" aria-label="Submit search" className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition-colors"><Search className="size-4"/></Button>
          </div>
        </Field>
      )}/>
    </form>
  );
}
