import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  CreditCard,
  MapPin,
  Package,
  ShoppingBag,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import AccountContentHeading from "@/features/account/components/AccountContentHeading/AccountContentHeading";
import AccountProductImage from "@/features/account/components/AccountProductImage/AccountProductImage";
import type {
  OrderCardProps,
  OrdersPageProps,
} from "@/features/orders/types/order.types";

const currency = (amount: number) =>
  new Intl.NumberFormat("en-US").format(amount);

function OrderCard({ order }: OrderCardProps) {
  const itemCount = order.cartItems.reduce((sum, item) => sum + item.count, 0);

  const firstItem = order.cartItems[0];
  const isDelivered = order.isDelivered;
  const status = isDelivered ? "Delivered" : "Processing";

  // Change paymentMethod if your API uses a different property.
  const isCashPayment =
    order.paymentMethodType?.toLowerCase().includes("cash") ?? false;

  return (
    <details className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 open:border-green-200 open:shadow-lg open:shadow-green-100/50">
      {/* Collapsed / Header */}
      <summary className="cursor-pointer list-none p-4 sm:p-6 [&::-webkit-details-marker]:hidden">
        <div className="flex min-w-0 gap-3 sm:gap-5">
          {/* Product Image */}
          <div className="relative shrink-0">
            <AccountProductImage
              src={firstItem?.product?.imageCover ?? ""}
              alt={firstItem?.product?.title ?? "Product image"}
              className="size-[72px] rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white p-2 sm:size-24 lg:size-28"
            />

            {order.cartItems.length > 1 && (
              <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white shadow-lg">
                +{order.cartItems.length - 1}
              </span>
            )}
          </div>

          {/* Order Information */}
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex min-w-0 items-start justify-between gap-2 sm:gap-3">
              <div className="min-w-0 flex-1">
                <Badge
                  variant="secondary"
                  className={`mb-2 gap-1.5 rounded-lg px-2.5 py-1 ${
                    isDelivered
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-600"
                  }`}
                >
                  {isDelivered ? (
                    <Package className="size-3" />
                  ) : (
                    <CalendarDays className="size-3" />
                  )}
                  {status}
                </Badge>

                <h2 className="flex min-w-0 items-center gap-2 text-lg font-bold text-gray-900">
                  <span className="shrink-0 text-xs text-gray-400">#</span>
                  <span className="min-w-0 truncate">{order._id}</span>
                </h2>
              </div>

              {/* Payment Icon */}
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
                {isCashPayment ? (
                  <Banknote className="size-4" />
                ) : (
                  <CreditCard className="size-4" />
                )}
              </span>
            </div>

            {/* Order Metadata */}
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-500">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5 text-gray-400" />
                {new Date(order.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>

              <span className="size-1 rounded-full bg-gray-300" />

              <span className="flex items-center gap-1.5">
                <Package className="size-3.5 text-gray-400" />
                {itemCount} items
              </span>

              <span className="size-1 rounded-full bg-gray-300" />

              <span className="flex items-center gap-1.5">
                <MapPin className="size-3.5 text-gray-400" />
                {order.shippingAddress.city}
              </span>
            </div>

            {/* Price and Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-2xl font-bold text-gray-900">
                  {currency(order.totalOrderPrice)}
                </span>
                <span className="ml-1 text-sm font-medium text-gray-400">
                  EGP
                </span>
              </div>

              <span className="inline-flex items-center gap-1 text-sm font-medium text-green-700 transition-colors group-open:text-gray-500 group-open:hover:text-gray-700 group-hover:text-green-800 group-open:group-hover:text-gray-700">
                <span className="group-open:hidden">Details</span>
                <span className="hidden group-open:inline">Hide</span>

                <ChevronDown className="size-4 group-open:hidden" />
                <ChevronUp className="hidden size-4 group-open:inline" />
              </span>
            </div>
          </div>
        </div>
      </summary>

      {/* Expanded Details */}
      <div className="border-t border-gray-100 bg-gray-50/50">
        <div className="p-5 sm:p-6">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-900">
            <span className="flex size-6 items-center justify-center rounded-lg bg-green-100">
              <ClipboardList className="size-3.5 text-green-700" />
            </span>
            Order Items
          </h3>
          <div className="space-y-3">
            {order.cartItems.length > 0 ? (
              order.cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4"
                >
                  <AccountProductImage
                    src={item.product.imageCover}
                    alt={item.product.title}
                    className="size-16 shrink-0 rounded-xl bg-gray-50 p-2"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-gray-900">
                      {item.product.title}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      <span className="font-medium text-gray-700">
                        {item.count}
                      </span>{" "}
                      × {currency(item.price)} EGP
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-lg font-bold text-gray-900">
                      {currency(item.count * item.price)}
                    </p>
                    <p className="text-xs text-gray-400">EGP</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="rounded-xl border border-dashed bg-white p-6 text-center text-sm text-gray-500">
                No product details available for this order.
              </p>
            )}
          </div>
        </div>

        {/* Address and Summary */}
        <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2 sm:px-6 sm:pb-6">
          {/* Delivery Address */}
          <section className="rounded-xl border border-gray-100 bg-white p-4">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
              <span className="flex size-6 items-center justify-center rounded-lg bg-blue-100">
                <MapPin className="size-3.5 text-blue-600" />
              </span>
              Delivery Address
            </h3>

            <div className="space-y-2">
              <p className="font-medium text-gray-900">
                {order.shippingAddress.city}
              </p>

              <p className="text-sm leading-relaxed text-gray-600">
                {order.shippingAddress.details}
              </p>

              <p className="flex items-center gap-2 pt-1 text-sm text-gray-600">
                <span className="text-xs text-gray-400">☎</span>
                {order.shippingAddress.phone}
              </p>
            </div>
          </section>

          {/* Order Summary */}
          <section className="rounded-xl border border-amber-200 bg-amber-100 p-4">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
              <span className="flex size-6 items-center justify-center rounded-lg bg-amber-500">
                <CalendarDays className="size-3.5 text-white" />
              </span>
              Order Summary
            </h3>

            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <dt>Subtotal</dt>
                <dd className="font-medium">
                  {currency(order.totalOrderPrice)} EGP
                </dd>
              </div>

              <div className="flex justify-between border-b border-amber-200 pb-2 text-gray-600">
                <dt>Shipping</dt>
                <dd className="font-medium">Free</dd>
              </div>

              <div className="flex justify-between pt-1">
                <dt className="font-semibold text-gray-900">Total</dt>
                <dd className="text-lg font-bold text-gray-900">
                  {currency(order.totalOrderPrice)} EGP
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </details>
  );
}

export default function OrdersPageView({ orders }: OrdersPageProps) {
  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-7 md:py-8">
      <AccountContentHeading
        title="My Orders"
        description={`Track and manage your ${orders.length} orders`}
        icon={ShoppingBag}
        action={
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-green-700"
          >
            <ArrowRight className="size-4" />
            Continue Shopping
          </Link>
        }
      />

      {orders.length ? (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <OrderCard key={order._id} order={order} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border bg-white py-14 text-center">
          <Package className="mx-auto size-10 text-gray-300" />
          <h2 className="mt-4 font-semibold">No orders yet</h2>
          <p className="mt-1 text-sm text-gray-500">
            Your completed purchases will appear here.
          </p>
          <Button
            className="mt-5"
            nativeButton={false}
            render={<Link href="/products">Start Shopping</Link>}
          />
        </div>
      )}
    </div>
  );
}
