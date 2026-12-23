"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AccountProductImage from "@/features/account/components/AccountProductImage/AccountProductImage";
import type { WishlistPageProps } from "@/features/wishlist/types/wishlist.types";
import { useCart } from "@/context/CartContext";
import { Check } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { toast } from "@/components/ui/toast";

const currency = (amount: number) => new Intl.NumberFormat("en-US").format(amount);

export default function WishlistPageView({ products,apiTokenAvailable }: WishlistPageProps) {
  const [visibleItems, setVisibleItems] = useState(products);
  const [removingProductId, setRemovingProductId] = useState<string | null>(null);
  const { addProductToCart, toggleWishlist, cartItemsIDs } = useCart();
  useEffect(() => {
  if (apiTokenAvailable) return;

  toast.add({
    title: "Store account required",
    description:
      "Your account is not connected to the store API. Please sign in with your store account.",
    type: "warning",
  });
}, [apiTokenAvailable]);
  return <div className="bg-gray-50/70">
    <header className="border-b border-gray-100 bg-white"><div className="mx-auto w-full max-w-screen-2xl px-4 py-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500"><Link href="/" className="hover:text-green-700">Home</Link><span>/</span><span className="text-gray-800">Wishlist</span></nav>
      <div className="mt-4 flex items-center gap-4"><span className="flex size-12 items-center justify-center rounded-xl bg-rose-50 text-rose-500"><Heart className="size-6 fill-current"/></span><div><h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1><p className="text-sm text-gray-500">{visibleItems.length} items saved</p></div></div>
    </div></header>
    <section aria-label="Saved products" className="mx-auto min-h-80 w-full max-w-screen-2xl px-4 py-8">
      {visibleItems.length === 0 ? <div className="rounded-2xl border bg-white py-14 text-center"><Heart className="mx-auto size-10 text-gray-300"/><h2 className="mt-4 font-semibold">Your wishlist is empty</h2><p className="mt-1 text-sm text-gray-500">Save products here to find them later.</p><Button className="mt-5" nativeButton={false} render={<Link href="/products">Browse Products</Link>}/></div> : <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="hidden grid-cols-[minmax(0,1fr)_140px_120px_180px] gap-4 bg-gray-50 px-6 py-4 text-sm text-gray-500 lg:grid"><span>Product</span><span>Price</span><span>Status</span><span className="text-right">Actions</span></div>
        {visibleItems.map((item) => <article key={item._id} className="grid gap-4 border-t border-gray-100 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_140px_120px_180px] lg:items-center lg:gap-4">
          <div className="flex min-w-0 items-center gap-4"><Link href={`/products/${item._id}`} aria-label={`View ${item.title}`}><AccountProductImage src={item.imageCover} alt={item.title} className="size-20 sm:size-20"/></Link><div className="min-w-0"><Link href={`/products/${item._id}`} className="line-clamp-2 font-medium text-gray-900 hover:text-green-700">{item.title}</Link><p className="mt-1 text-sm text-gray-400">{item.category.name}</p></div></div>
          <div className="flex items-baseline gap-1 text-sm md:block"><span className="text-gray-500 md:hidden">Price:</span><b>{currency(item.priceAfterDiscount ?? item.price)} EGP</b>{item.priceAfterDiscount && <del className="ml-2 text-xs text-gray-400">{currency(item.price)} EGP</del>}</div>
          <div className="flex items-center gap-2 text-sm text-gray-500 md:block"><span className="md:hidden">Status:</span>{item.quantity === 0 ? <Badge variant="secondary" className="bg-gray-100 text-gray-600">Out of Stock</Badge> : <Badge variant="secondary" className="gap-1 bg-green-50 text-green-700"><span className="size-1.5 rounded-full bg-green-500"/>In Stock</Badge>}</div>
          <div className="flex gap-2">{cartItemsIDs.includes(item._id) ? <Button type="button" variant="secondary" className="flex-1 bg-gray-100 text-gray-700" nativeButton={false} render={<Link href="/cart"/>}><Check className="size-4 text-green-600"/>View Cart</Button> : <Button type="button" className="flex-1 bg-green-600" disabled={item.quantity === 0} onClick={() => addProductToCart(item._id)}><ShoppingCart className="size-4"/>Add to Cart</Button>}<Button type="button" size="icon" variant="outline" aria-label={`Remove ${item.title} from wishlist`} className="shrink-0 text-gray-400" onClick={() => setRemovingProductId(item._id)}><Trash2 className="size-4"/></Button></div>
        </article>)}
      </div>}
      {visibleItems.length > 0 && <Link href="/products" className="mt-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-700"><ArrowLeft className="size-4"/>Continue Shopping</Link>}
    </section>
    <AlertDialog open={removingProductId !== null} onOpenChange={(open) => { if (!open) setRemovingProductId(null); }}><AlertDialogContent><AlertDialogTitle>Remove from wishlist?</AlertDialogTitle><AlertDialogDescription>This product will be removed from your saved products.</AlertDialogDescription><div className="flex justify-end gap-2"><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={async () => { if (removingProductId && await toggleWishlist(removingProductId)) setVisibleItems((current) => current.filter((product) => product._id !== removingProductId)); setRemovingProductId(null); }}>Remove</AlertDialogAction></div></AlertDialogContent></AlertDialog>
  </div>;
}
