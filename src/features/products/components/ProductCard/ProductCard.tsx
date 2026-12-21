"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

import type { ProductCardProps } from "../../types/product-page.types";
import ProductCartAction from "../ProductCartAction/ProductCartAction";

export default function ProductCard({ product, compactAction = false }: ProductCardProps) {
  const { wishlistIds, toggleWishlist } = useCart();
  const hasRatings =
    product.ratingsQuantity > 0 && Number.isFinite(product.ratingsAverage);

  const rating = hasRatings
    ? Math.min(5, Math.max(0, product.ratingsAverage))
    : 0;

  const hasDiscount =
    product.priceAfterDiscount != null &&
    product.priceAfterDiscount > 0 &&
    product.priceAfterDiscount < product.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.price - product.priceAfterDiscount!) / product.price) * 100,
      )
    : 0;

  return (
    <article className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative block h-60 bg-white">
        <Image
          src={product.imageCover}
          alt={product.title}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 25vw, 20vw"
          className="object-contain"
        />

        {/* Discount Badge */}
        {hasDiscount && (
          <span className="absolute top-3 left-3 z-10 rounded bg-[#EF4444] px-2 py-1 text-xs font-semibold text-white">
            -{discountPercentage}%
          </span>
        )}

      </div>
      <div className="absolute top-3 right-3 z-20 flex flex-col gap-2">
        <Button type="button" variant="ghost" size="icon" aria-label={wishlistIds.includes(product._id) ? "Remove from wishlist" : "Add to wishlist"} className="size-9 rounded-full bg-white shadow-sm hover:bg-gray-100" onClick={() => toggleWishlist(product._id)}><Heart className={`size-4 ${wishlistIds.includes(product._id) ? "fill-red-500 text-red-500" : "text-gray-700"}`}/></Button>
        <Button nativeButton={false} render={<Link href={`/products/${product._id}`} aria-label={`View ${product.title} details`}/>} variant="ghost" size="icon" className="size-9 rounded-full bg-white shadow-sm hover:bg-gray-100"><Eye className="size-4 text-gray-700"/></Button>
      </div>

      {/* Product Information */}
      <div className="flex min-h-38 flex-col p-4">
        {/* Category */}
        {product.subcategory?.[0]?.name && (
          <span className="text-xs leading-4 font-medium text-gray-500">
            {product.subcategory[0].name}
          </span>
        )}

        {/* Title */}
        <h3 title={product.title} className="mt-1 line-clamp-2 text-base leading-6 font-medium text-gray-700">{product.title}</h3>

        {/* Rating */}
        <div className="mt-1 flex h-6 items-center">
          {hasRatings ? (
            <>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => {
                  const fillPercentage = Math.min(
                    100,
                    Math.max(0, (rating - index) * 100),
                  );

                  return (
                    <span key={index} className="relative inline-flex">
                      <Star
                        className="size-4 fill-current text-gray-200"
                        strokeWidth={0}
                      />

                      <span
                        className="absolute inset-0 overflow-hidden"
                        style={{ width: `${fillPercentage}%` }}
                      >
                        <Star
                          className="size-4 max-w-none fill-current text-[#FACC15]"
                          strokeWidth={0}
                        />
                      </span>
                    </span>
                  );
                })}
              </div>

              <span className="ml-2 text-xs font-medium text-gray-500">
                {rating.toFixed(1)} ({product.ratingsQuantity})
              </span>
            </>
          ) : (
            <span className="text-xs font-medium text-[#98A2B3]">
              No ratings yet
            </span>
          )}
        </div>

        {/* Price and Cart */}
        <div className="mt-1 z-20 flex flex-1 items-center justify-between">
          <div className="flex items-center gap-2">
            {hasDiscount ? (
              <>
                <span className="text-lg leading-7 font-bold text-[#16A34A]">
                  {product.priceAfterDiscount} EGP
                </span>

                <span className="text-sm text-gray-500 line-through">
                  {product.price} EGP
                </span>
              </>
            ) : (
              <span className="text-lg leading-7 font-bold text-gray-800">
                {product.price} EGP
              </span>
            )}
          </div>
            <ProductCartAction productId={product._id} isInStock={product.quantity > 0} compact={compactAction}/>
    
        </div>
      </div>
    </article>
  );
}
