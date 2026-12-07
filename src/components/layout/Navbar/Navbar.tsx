"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Headset, Heart, Menu, ShoppingCart, UserRound } from "lucide-react";
import MobileNavigationSheet from "./MobileNavigationSheet/MobileNavigationSheet";
import { headerConfig, navigationItems } from "../header-config";
import type { NavbarProps } from "../types";
import SearchBar from "./SearchBar/SearchBar";
import NavigationLinks from "./NavigationLinks/NavigationLinks";
import HeaderAction from "./HeaderAction/HeaderAction";
import AccountMenu from "./AccountMenu/AccountMenu";
import BrandLogo from "../BrandLogo/BrandLogo";
import { Spinner } from "@/components/ui/spinner";
import { getCartUser } from "@/features/cart/actions/cart.action";
import { useCart } from "@/context/CartContext";
import { authenticatedAccountLinks } from './../Footer/data';

export default function Navbar({
  user,
  navItems = navigationItems,
  categories,
  cartCount = 0,
  wishlistCount = 0,
  supportHref = headerConfig.supportHref,
  sessionStatus,
  onLogout,
  onSearch,
}: NavbarProps) {
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
  const {numOfCartItems, updateNumOfCartItems}=useCart()
  console.log("numOfCartItems",numOfCartItems);
  
  const router = useRouter();
  const resolvedNavItems = navItems.map((item) => {
    if (item.href !== "/categories") return item;

    const allCategoriesLink = item.children?.find(
      (child) => child.href === "/categories",
    ) ?? { label: "All Categories", href: "/categories" };
    const categoryLinks =
      categories ??
      item.children?.filter((child) => child.href !== "/categories") ??
      [];

    return {
      ...item,
      children: [allCategoriesLink, ...categoryLinks],
    };
  });
   useEffect(() => {
    if (sessionStatus ==="authenticated") {
      getCartUser().then(function (data) {
        updateNumOfCartItems(data.numOfCartItems)
      })
    }
   }, [updateNumOfCartItems,sessionStatus,numOfCartItems])
   // as a better solution u can initialize the value of the context using props assigned to the contextProvider
  function handleSearch(query: string) {
    if (onSearch) {
      onSearch(query);
      return;
    }

    const trimmedQuery = query.trim();

    router.push(
      trimmedQuery
        ? `/search?keyword=${encodeURIComponent(trimmedQuery)}`
        : "/search",
    );
  }
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-18 lg:gap-8">
          {/* Logo */}
          <BrandLogo variant="navbar" />

          {/* Desktop search */}
          <SearchBar onSearch={handleSearch} />

          {/* Desktop navigation */}
          <NavigationLinks items={resolvedNavItems} />

          {/* Header actions */}
          <div className="flex items-center gap-1 lg:gap-2">
            {/* Support */}
            <Link
              href={supportHref}
              className="mr-2 hidden items-center gap-2 border-r border-gray-200 pr-3 transition-opacity hover:opacity-80 lg:flex"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                <Headset className="h-5 w-5 text-primary" />
              </div>

              <div className="text-xs">
                <p className="text-gray-400">Support</p>
                <p className="font-semibold text-gray-700">24/7 Help</p>
              </div>
            </Link>

            {/* Signed-in account */}
            {sessionStatus === "loading" ? (
              <Spinner />
            ) : sessionStatus === "authenticated" ? (
              <>
                {" "}
                {/* Wishlist */}
                <HeaderAction
                  href="/wishlist"
                  label="Wishlist"
                  count={wishlistCount}
                  icon={<Heart className="h-5 w-5" />}
                />
                {/* Cart */}
                <HeaderAction
                  href="/cart"
                  label="Cart"
                  count={numOfCartItems}
                  icon={<ShoppingCart className="h-5 w-5" />}
                />
                {user && <AccountMenu user={user} onLogout={onLogout} />}
              </>
            ) : (
              <Link
                href="/login"
                className="ml-2 hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary/20 transition-colors  lg:flex"
              >
                <UserRound className="h-4 w-4" />
                Sign In
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setIsMobileSheetOpen(true)}
              className="lg:hidden cursor-pointer"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMobileSheetOpen && (
          <MobileNavigationSheet
            open={isMobileSheetOpen}
            onOpenChange={setIsMobileSheetOpen}
            user={user}
            navItems={resolvedNavItems}
            supportHref={supportHref}
            onLogout={onLogout}
            onSearch={handleSearch}
          />
        )}
      </div>
    </header>
  );
}
