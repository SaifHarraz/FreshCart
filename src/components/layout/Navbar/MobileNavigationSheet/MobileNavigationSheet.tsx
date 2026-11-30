"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BrandLogo from "../../BrandLogo/BrandLogo";
import Link from "next/link";
import {
  Headset,
  Heart,
  Search,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { Field } from "@/components/ui/field";
import { searchQuerySchema, type SearchQueryValues } from "@/features/search/schema/search-query.schema";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";

import type { MobileNavigationSheetProps } from "./types";

export default function MobileNavigationSheet({
  open,
  onOpenChange,
  user,
  navItems,
  supportHref,
  onLogout,
  onSearch,
}: MobileNavigationSheetProps) {
  const searchForm = useForm<SearchQueryValues>({
    resolver: zodResolver(searchQuerySchema),
    defaultValues: { query: "" },
  });

  function closeSheet() {
    onOpenChange(false);
  }

  function handleSearch(values: SearchQueryValues) {
    try {
      onSearch?.(values.query);
      closeSheet();
      showFormResultToast({ success: true, message: values.query.trim() ? `Showing results for “${values.query.trim()}”.` : "Showing all products." }, { success: "Search submitted", error: "Search failed", successFallback: "Your search was submitted.", errorFallback: "Unable to search products. Please try again." });
    } catch (error) {
      showFormResultToast({ success: false, message: error instanceof Error ? error.message : undefined }, { success: "Search submitted", error: "Search failed", successFallback: "Your search was submitted.", errorFallback: "Unable to search products. Please try again." });
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-80 max-w-[85vw] gap-0 overflow-y-auto p-0"
      >
        <SheetTitle className="sr-only">
          Mobile Navigation
        </SheetTitle>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-4">
          <BrandLogo variant="navbar" />

          <button
            type="button"
            onClick={closeSheet}
            aria-label="Close menu"
            className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Search */}
        <form onSubmit={searchForm.handleSubmit(handleSearch, (errors) => showValidationToast(errors, "Search failed"))} className="border-b border-gray-100 p-4">
          <Controller name="query" control={searchForm.control} render={({ field }) => (
            <Field className="gap-0">
              <label htmlFor="mobile-search" className="sr-only">Search products</label>
              <div className="relative">
                <input {...field} id="mobile-search" type="search" placeholder="Search products..." aria-label="Search products" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-12 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-primary focus:bg-white"/>
                <button type="submit" aria-label="Search" className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg bg-primary text-white"><Search className="size-4"/></button>
              </div>
            </Field>
          )}/>
        </form>

        {/* Main navigation */}
        <nav className="p-4">
          <div className="space-y-1">
            {navItems.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeSheet}
                  className="flex items-center rounded-xl px-4 py-3 text-base font-medium text-gray-700 transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
                {item.children?.length ? (
                  <div className="mb-2 ml-4 flex flex-col border-l border-gray-200 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={closeSheet}
                        className="py-2 text-sm text-gray-500 transition-colors hover:text-primary"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </nav>

        <div className="mx-4 border-t border-gray-100" />

        {/* Shopping links */}
        <div className="space-y-1 p-4">
          <Link
            href="/wishlist"
            onClick={closeSheet}
            className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors "
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-red-50">
              <Heart className="size-5 text-red-500" />
            </span>
            <span className="font-medium text-gray-700">
              Wishlist
            </span>
          </Link>

          <Link
            href="/cart"
            onClick={closeSheet}
            className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors "
          >
            <span className="flex size-9 items-center justify-center rounded-full ">
              <ShoppingCart className="size-5 text-primary" />
            </span>
            <span className="font-medium text-gray-700">
              Cart
            </span>
          </Link>
        </div>

        <div className="mx-4 border-t border-gray-100" />

        {/* Account actions */}
        <div className="p-4">
          {user ? (
            <div className="space-y-2">
              <Link
                href="/profile"
                onClick={closeSheet}
                className="flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 "
              >
                <UserRound className="size-5 text-primary" />
                {user.name}
              </Link>

              <button
                type="button"
                onClick={() => {
                  closeSheet();
                  onLogout?.();
                }}
                className="w-full rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                href="/login"
                onClick={closeSheet}
                className="flex items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors "
              >
                Sign In
              </Link>

              <Link
                href="/signup"
                onClick={closeSheet}
                className="flex items-center justify-center rounded-xl border-2 border-primary px-4 py-3 text-sm font-semibold text-primary transition-colors "
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Support */}
        <Link
          href={supportHref}
          onClick={closeSheet}
          className="mx-4 mb-4 mt-1 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 transition-colors "
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full ">
            <Headset className="size-5 text-primary" />
          </span>

          <span>
            <span className="block text-sm font-semibold text-gray-700">
              Need Help?
            </span>
            <span className="block text-sm text-primary">
              Contact Support
            </span>
          </span>
        </Link>
      </SheetContent>
    </Sheet>
  );
}
