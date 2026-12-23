"use client";

import {
  BadgeCheck,
  CheckCircle2,
  Package,
  RotateCcw,
  Star,
  Truck,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import type { ProductTabsProps } from "@/features/products/types/product-tabs.types";

const productTabTriggerClassName =
  "h-full flex-none gap-2 rounded-none border-0 px-6 py-4 text-base font-medium text-gray-600 shadow-none after:bottom-[-1px] after:bg-[#16A34A] after:opacity-0 data-active:!bg-green-50/50 data-active:text-[#16A34A] data-active:after:opacity-100";

function RatingStars({ rating }: { rating: number }) {
  const safeRating = Number.isFinite(rating)
    ? Math.min(5, Math.max(0, rating))
    : 0;

  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${safeRating.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => {
        const fillPercentage = Math.min(
          100,
          Math.max(0, (safeRating - index) * 100),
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
  );
}

function ReviewCard({
  review,
}: {
  review: ProductTabsProps["reviewsResponse"]["data"][number];
}) {
  const initials = review.user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <article className="rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-[#D1D5DB] sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-sm font-semibold text-[#15803D]">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <h4 className="truncate text-sm font-semibold text-gray-900">
                {review.user.name}
              </h4>

              <p className="mt-1 text-xs text-[#8A929E]">
                {new Date(review.createdAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-md bg-amber-50 px-2.5 py-1">
              <RatingStars rating={review.rating} />
              <span className="text-xs font-semibold text-[#92400E]">
                {review.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <p className="mt-4 line-clamp-3 whitespace-pre-line break-words text-sm leading-6 text-gray-600">
            {review.review}
          </p>
        </div>
      </div>
    </article>
  );
}

function ProductDetails({ product }: Pick<ProductTabsProps, "product">) {
  const information: [string, string][] = [
    ["Category", product.category.name],
    [
      "Subcategory",
      product.subcategory.map((item) => item.name).join(", ") || "—",
    ],
    ["Brand", product.brand.name],
    ["Items Sold", product.sold.toLocaleString()],
  ];

  const features = [
    "Premium Quality Product",
    "100% Authentic Guarantee",
    "Fast & Secure Packaging",
    "Quality Tested",
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h3 className="text-lg font-semibold leading-7 text-gray-900">
          About this Product
        </h3>
        <p className="text-base font-medium leading-6.5 text-gray-600">
          {product.description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4">
          <h4 className="text-base font-medium leading-6 text-gray-900">
            Product Information
          </h4>

          <dl className="space-y-2">
            {information.map(([label, value]) => (
              <div
                key={label}
                className="flex min-w-0 items-start justify-between gap-3 text-sm leading-5"
              >
                <dt className="shrink-0 text-gray-500">{label}</dt>

                <dd className="min-w-0 max-w-full break-words [overflow-wrap:anywhere] text-right font-medium text-gray-900">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4">
          <h4 className="text-base font-medium leading-6 text-gray-900">
            Key Features
          </h4>

          <ul className="space-y-2">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm leading-5 text-gray-600"
              >
                <CheckCircle2 className="size-4 shrink-0 fill-[#16A34A] text-white" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function ReviewsContent({ product, reviewsResponse }: ProductTabsProps) {
  const hasRatings =
    product.ratingsQuantity > 0 && Number.isFinite(product.ratingsAverage);

  const rating = hasRatings
    ? Math.min(5, Math.max(0, product.ratingsAverage))
    : 0;

  return (
    <div className="space-y-6">
      {/* Full-width Rating Overview */}
      <section className="rounded-lg border border-gray-200 bg-gray-50 p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">
              Overall Customer Rating
            </p>

            {hasRatings ? (
              <>
                <div className="mt-2 flex items-end gap-2">
                  <span className="text-5xl font-semibold tracking-tight text-gray-900">
                    {rating.toFixed(1)}
                  </span>
                  <span className="mb-1 text-sm text-[#8A929E]">out of 5</span>
                </div>

                <div className="mt-3">
                  <RatingStars rating={rating} />
                </div>
              </>
            ) : (
              <p className="mt-3 text-sm text-[#98A2B3]">No ratings yet</p>
            )}
          </div>

          <div className="border-t border-gray-200 pt-4 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
            <p className="text-3xl font-semibold text-gray-900">
              {product.ratingsQuantity.toLocaleString()}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              {product.ratingsQuantity === 1
                ? "Customer review"
                : "Customer reviews"}
            </p>
          </div>
        </div>
      </section>

      {/* Reviews List */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Customer Reviews
            </h3>

            <p className="mt-1 text-sm text-[#8A929E]">
              What customers are saying about this product
            </p>
          </div>

          <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
            {reviewsResponse.results.toLocaleString()}{" "}
            {reviewsResponse.results === 1 ? "review" : "reviews"}
          </span>
        </div>

        {reviewsResponse.data.length > 0 ? (
          <div className="max-h-110 space-y-3 overflow-y-auto overscroll-contain pr-2 [scrollbar-color:#D1D5DB_transparent] [scrollbar-width:thin]">
            {reviewsResponse.data.map((review) => (
              <ReviewCard key={review._id} review={review} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D1D5DB] py-14 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-gray-100 text-[#9CA3AF]">
              <Star className="size-5 fill-current" />
            </div>

            <h4 className="mt-4 font-semibold text-gray-900">No reviews yet</h4>

            <p className="mt-1 max-w-xs text-sm leading-6 text-gray-500">
              There are no customer reviews for this product yet.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function ShippingContent() {
  const items = [
    {
      icon: Truck,
      title: "Delivery Information",
      description:
        "Available delivery methods, costs, and estimated arrival information are presented during checkout.",
    },
    {
      icon: RotateCcw,
      title: "Returns & Exchanges",
      description:
        "Return and exchange conditions depend on the applicable store policy and product eligibility.",
    },
    {
      icon: BadgeCheck,
      title: "Order Assistance",
      description:
        "Contact customer support for assistance with delivery or order-related questions.",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold leading-7 text-gray-900">
          Shipping & Returns
        </h3>
        <p className="mt-2 text-sm leading-5 text-gray-500">
          Everything you need to know about your order.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {items.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="rounded-lg border border-gray-200 bg-white p-5"
          >
            <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-green-100 text-[#15803D]">
              <Icon className="size-5 fill-current" strokeWidth={1.8} />
            </div>
            <h4 className="font-semibold text-gray-900">{title}</h4>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              {description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function ProductTabs({
  product,
  reviewsResponse,
}: ProductTabsProps) {
  return (
    <section className="mt-14 w-full min-w-0">
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
        <Tabs defaultValue="details" className="w-full gap-0">
          <TabsList
            variant="line"
            className="flex h-18.25 w-full justify-start gap-0 overflow-x-auto rounded-none border-b border-gray-200 bg-white p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:h-14.5"
          >
            <TabsTrigger value="details" className={productTabTriggerClassName}>
              <Package
                className="size-4.5 shrink-0 fill-current"
                strokeWidth={1.8}
              />
              <span>Product Details</span>
            </TabsTrigger>

            <TabsTrigger value="reviews" className={productTabTriggerClassName}>
              <Star
                className="size-4.5 shrink-0 fill-current"
                strokeWidth={1.8}
              />
              <span>Reviews ({reviewsResponse.results})</span>
            </TabsTrigger>

            <TabsTrigger
              value="shipping"
              className={productTabTriggerClassName}
            >
              <Truck
                className="size-4.5 shrink-0 fill-current"
                strokeWidth={1.8}
              />
              <span>Shipping & Returns</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="m-0 p-6">
            <ProductDetails product={product} />
          </TabsContent>

          <TabsContent value="reviews" className="m-0 p-6">
            <ReviewsContent
              product={product}
              reviewsResponse={reviewsResponse}
            />
          </TabsContent>

          <TabsContent value="shipping" className="m-0 p-6">
            <ShippingContent />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
