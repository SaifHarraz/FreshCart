import { Suspense } from "react";
import WishlistPageView from "@/features/wishlist/components/WishlistPageView/WishlistPageView";
import { getWishlist } from "@/features/wishlist/actions/wishlist.actions";

async function WishlistContent() {
  const response = await getWishlist();
   return (
  <WishlistPageView
    products={response?.data ?? []}
    apiTokenAvailable={!!response}
  />
);
}

export default function Page() {
  return <Suspense fallback={<div className="mx-auto max-w-screen-2xl animate-pulse px-4 py-8"><div className="h-16 w-full rounded-xl bg-gray-100"/><div className="mt-6 overflow-hidden rounded-2xl border border-gray-100 bg-white">{[0,1,2].map((row) => <div key={row} className="h-32 border-b border-gray-100 bg-gray-50/60"/>)}</div></div>}><WishlistContent /></Suspense>;
}
