"use client";

import { useState } from "react";
import {
  Heart,
  Minus,
  Plus,
  Zap,
  Share2,
  Truck,
  RotateCcw,
  ShieldCheck,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ProductInfoProps } from "../../types/product-page.types";
import ProductCartAction from "./../ProductCartAction/ProductCartAction";
import { updateProductQuantity } from "@/features/cart/actions/cart.action";
import { toast } from "@/components/ui/toast";
import { useCart } from "@/context/CartContext";

const benefits = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Orders over $550",
  },
  {
    icon: RotateCcw,
    title: "30 Days Return",
    description: "Money back",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "100% Protected",
  },
];

export default function ProductInfo({ product }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);
  const isInStock = product.quantity > 0;

  const hasDiscount =
    product.priceAfterDiscount != null &&
    product.priceAfterDiscount > 0 &&
    product.priceAfterDiscount < product.price;

  const unitPrice = hasDiscount ? product.priceAfterDiscount! : product.price;

  const totalPrice = unitPrice * quantity;

  const hasRatings =
    product.ratingsQuantity > 0 && Number.isFinite(product.ratingsAverage);

  const rating = hasRatings
    ? Math.min(5, Math.max(0, product.ratingsAverage))
    : 0;

  const { cartItemsIDs, wishlistIds, toggleWishlist } = useCart();
  const isInWishlist = wishlistIds.includes(product._id);
  const updateQuantity = async (value: number) => {
    const newQuantity = Math.min(product.quantity, Math.max(1, value));
    if (cartItemsIDs.includes(product._id)) {
      try {
        await updateProductQuantity(product._id, newQuantity);
        setQuantity(newQuantity);
        toast.add({
          title: `Product Quantity updated to ${value}`,
          type: "success",
        });
      } catch (error) {
        console.error("Quantity update failed:", error);
      }
    }
  };

  return (
    <section className="flex h-fit w-full min-w-0 flex-col rounded-xl bg-white p-4 shadow-sm sm:p-6 md:min-h-194">
      {/* Category and Brand */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-[#15803D]">
          {product.category.name}
        </span>

        <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
          {product.brand.name}
        </span>
      </div>

      {/* Title */}
      <h1 className="mt-4 block w-full min-w-0 max-w-full whitespace-normal break-words [overflow-wrap:anywhere] text-xl leading-8 font-bold text-gray-900 sm:text-2xl sm:leading-9 md:text-3xl">
        {product.title}
      </h1>

      {/* Rating */}
      <div className="mt-3 flex items-center gap-3">
        {hasRatings ? (
          <>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className={`size-4 ${
                    index < Math.round(rating)
                      ? "fill-current text-[#FACC15]"
                      : "fill-current text-gray-200"
                  }`}
                  strokeWidth={0}
                />
              ))}
            </div>

            <span className="text-sm text-gray-600">
              {rating.toFixed(1)} ({product.ratingsQuantity} reviews)
            </span>
          </>
        ) : (
          <span className="text-sm text-[#98A2B3]">No reviews yet</span>
        )}
      </div>

      {/* Price */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="text-3xl leading-9 font-bold text-gray-900">
          {unitPrice} EGP
        </span>

        {hasDiscount && (
          <span className="text-lg text-[#98A2B3] line-through">
            {product.price} EGP
          </span>
        )}
      </div>

      {/* Stock Status */}
      <div className="mt-6">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ${
            isInStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          <span
            className={`size-2 rounded-full ${
              isInStock ? "bg-green-500" : "bg-red-500"
            }`}
          />
          {isInStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      {/* Description and Quantity */}
      <div className="mt-6 border-t border-gray-100 pt-5">
        <p className="text-base leading-6.5 text-gray-600">
          {product.description}
        </p>

        <div className="mt-6">
          <label className="text-sm font-medium text-gray-700">Quantity</label>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <div className="flex h-12 items-center overflow-hidden rounded-lg border-2 border-gray-200">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Decrease quantity"
                disabled={!isInStock || quantity <= 1}
                onClick={async () => await updateQuantity(quantity - 1)}
                className="h-full w-11 rounded-none"
              >
                <Minus className="size-4" />
              </Button>

              <span className="min-w-16 text-center text-lg font-medium text-gray-700">
                {quantity}
              </span>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Increase quantity"
                disabled={!isInStock || quantity >= product.quantity}
                onClick={async () => await updateQuantity(quantity + 1)}
                className="h-full w-11 rounded-none"
              >
                <Plus className="size-4" />
              </Button>
            </div>

            <span className="text-sm text-gray-500">
              {product.quantity} available
            </span>
          </div>
        </div>
      </div>

      {/* Total Price */}
      <div className="mt-5 flex items-center justify-between rounded-lg bg-gray-50 p-3">
        <span className="text-sm font-medium text-gray-500">Total Price:</span>

        <span className="text-xl font-bold text-[#16A34A]">
          {totalPrice.toFixed(2)} EGP
        </span>
      </div>

      {/* Purchase Actions */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ProductCartAction productId={product._id} isInStock={isInStock} />
        <Button
          type="button"
          disabled={!isInStock}
          className="h-12 bg-gray-900 text-sm font-semibold text-white hover:bg-gray-800"
        >
          <Zap className="size-4" />
          Buy Now
        </Button>
      </div>

      {/* Wishlist and Share */}
      <div className="mt-4 grid min-w-0 grid-cols-[minmax(0,1fr)_3rem] gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-12 min-w-0 w-full whitespace-normal border-gray-200 px-2 text-xs leading-4 text-gray-700 sm:text-sm"
          onClick={() => toggleWishlist(product._id)}
        >
          <Heart
            className={`size-4 shrink-0 ${
              isInWishlist ? "fill-red-500 text-red-500" : ""
            }`}
          />

          <span className="min-w-0 whitespace-normal break-words text-center">
            {isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          </span>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Share product"
          className="size-12 shrink-0 border-gray-200 text-gray-700"
        >
          <Share2 className="size-4" />
        </Button>
      </div>

      {/* Benefits */}
      <div className="mt-auto grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:grid-cols-3">
        {benefits.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-[#16A34A]">
              <Icon className="size-5" />
            </span>

            <div className="min-w-0">
              <p className="text-xs font-medium text-gray-700">{title}</p>
              <p className="text-[10px] text-gray-500">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
