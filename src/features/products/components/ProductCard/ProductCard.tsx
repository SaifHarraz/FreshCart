import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

import type { ProductCardProps } from "../../types/product-page.types";
import AddToCartButton from "@/components/shared/addToCartButton";

export default function ProductCard({ product }: ProductCardProps) {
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
    <article className="group relative cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-white">
      <Link
        href={`/products/${product._id}`}
        aria-label={`View ${product.title} details`}
        className="absolute inset-0 z-10 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
      />
      {/* Product Image */}
      <div className="relative h-60 bg-white">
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

        {/* Product Actions */}
        <div className="absolute  top-3 right-3 z-20 flex flex-col gap-2">
           {/* <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Add to wishlist"
      className="size-8 rounded-full bg-white shadow-sm hover:bg-gray-100"
      onClick={()=>addProductToCart(productId)}
    >
      <Heart className="size-4 text-gray-700" />
    </Button> */}

          {/* <AddToWishlistButton productId={product._id} /> */}
        </div>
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
        <h3
          title={product.title}
          className="mt-1 line-clamp-2 text-base leading-6 font-medium text-gray-700"
        >
          {product.title}
        </h3>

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

          <AddToCartButton productId={product._id} />
        </div>
      </div>
    </article>
  );
}
