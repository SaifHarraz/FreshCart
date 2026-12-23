"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "@/components/ui/toast";
import { useCart } from "@/context/CartContext";
import {
  ArrowLeft,
  Check,
  LockKeyhole,
  Minus,
  Plus,
  ShoppingCart,
  Tag,
  Trash2,
  Truck,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import AccountContentHeading from "../../../account/components/AccountContentHeading/AccountContentHeading";
import AccountProductImage from "../../../account/components/AccountProductImage/AccountProductImage";

import type { CartPageProps } from "../../types/cart.types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const currency = (amount: number) =>
  new Intl.NumberFormat("en-US").format(amount);

export default function CartPageView({
  cart,
  numOfCartItems,
  apiTokenAvailable,
}: CartPageProps) {
  const router = useRouter();
  const { setProductQuantity, removeProductFromCart, clearCart } = useCart();
  const [pendingProductId, setPendingProductId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmRemoveProductId, setConfirmRemoveProductId] = useState<
    string | null
  >(null);
  const items = cart?.products ?? [];
  const count = numOfCartItems;
  const subtotal = cart?.totalCartPrice ?? 0;
  const shipping = subtotal >= 500 ? 0 : 50;
  const shippingProgress = Math.min((subtotal / 500) * 100, 100);
  useEffect(() => {
  if (apiTokenAvailable) return;

  toast.add({
    title: "Store account required",
    description:
      "Your account is not connected to the store API. Please sign in with your store account.",
    type: "warning",
  });
}, [apiTokenAvailable]);
  return (
    <div className="bg-gray-50/70">
      <div className="mx-auto w-full max-w-screen-2xl px-4 py-7 md:py-8">
        <AccountContentHeading
          title="Shopping Cart"
          icon={ShoppingCart}
          description={
            <span>
              You have <b className="text-green-600">{count} items</b> in your
              cart
            </span>
          }
        />

        {items.length === 0 ? (
          <div className="my-10 rounded-2xl border bg-white px-5 py-14 text-center">
            <ShoppingCart className="mx-auto size-10 text-gray-300" />

            <h2 className="mt-4 text-lg font-semibold">Your cart is empty</h2>

            <p className="mt-1 text-sm text-gray-500">
              Browse the catalog and add products you love.
            </p>

            <Button
              className="mt-5"
              nativeButton={false}
              render={<Link href="/products">Start Shopping</Link>}
            />
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_480px] xl:gap-8">
            {/* Cart Items */}
            <section aria-label="Cart items" className="space-y-3">
              {items.map((item) => {
                const product = item.product;
                const itemTotal = item.price * item.count;
                const inStock = product.quantity > 0;

                return (
                  <article
                    key={item._id}
                    className="relative rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                  >
                    {pendingProductId === product._id && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-white/60">
                        <LoaderCircle
                          className="size-8 animate-spin text-green-600"
                          aria-label="Updating cart item"
                        />
                      </div>
                    )}
                    <div className="grid gap-4 sm:grid-cols-[112px_minmax(0,1fr)_auto] sm:items-center">
                      <AccountProductImage
                        src={product.imageCover}
                        alt={product.title}
                        className="size-24 sm:size-28"
                      />

                      {/* Product Information */}
                      <div className="min-w-0 self-start sm:self-center">
                        <h2 className="font-semibold text-gray-900">
                          {product.title}
                        </h2>

                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                          <span className="rounded-full bg-green-50 px-2.5 py-1 text-green-700">
                            {product.category?.name ?? "Product"}
                          </span>

                          {product.brand?.name && (
                            <span>· {product.brand.name}</span>
                          )}
                        </div>

                        <p className="mt-3 font-bold text-green-600">
                          {currency(item.price)} EGP{" "}
                          <span className="text-xs font-normal text-gray-400">
                            per unit
                          </span>
                        </p>

                        {/* Quantity */}
                        <div className="mt-4 inline-flex items-center gap-1 rounded-xl border bg-gray-50 p-1">
                          <Button
                            aria-label="Decrease quantity"
                            variant="outline"
                            size="icon"
                            className="size-8 bg-white"
                            type="button"
                            disabled={item.count <= 1}
                            onClick={async () => {
                              setPendingProductId(product._id);

                              try {
                                const updated = await setProductQuantity(
                                  product._id,
                                  item.count - 1,
                                );

                                if (updated) router.refresh();
                              } finally {
                                setPendingProductId(null);
                              }
                            }}
                          >
                            <Minus className="size-4" />
                          </Button>

                          <span className="min-w-8 text-center text-sm font-semibold">
                            {item.count}
                          </span>

                          <Button
                            aria-label="Increase quantity"
                            size="icon"
                            className="size-8"
                            type="button"
                            disabled={item.count >= product.quantity}
                            onClick={async () => {
                              setPendingProductId(product._id);

                              try {
                                const updated = await setProductQuantity(
                                  product._id,
                                  item.count + 1,
                                );

                                if (updated) router.refresh();
                              } finally {
                                setPendingProductId(null);
                              }
                            }}
                          >
                            <Plus className="size-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="flex items-end justify-between gap-4 sm:flex-col sm:items-end">
                        <div className="text-right">
                          <span className="block text-xs text-gray-400">
                            Total
                          </span>

                          <b className="text-lg text-gray-900">
                            {currency(itemTotal)}
                            <span className="text-xs font-normal text-gray-400">
                              {" "}
                              EGP
                            </span>
                          </b>
                        </div>

                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Remove ${product.title}`}
                          className="border-red-200 bg-red-50 text-red-500 hover:bg-red-100"
                          onClick={() => setConfirmRemoveProductId(product._id)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Stock Status */}
                    <span
                      className={`ml-1 mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-white ${
                        inStock ? "bg-green-500" : "bg-red-500"
                      }`}
                    >
                      {inStock && <Check className="size-3" />}
                      {inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </article>
                );
              })}

              {/* Cart Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-4 text-sm">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-green-700 hover:text-green-800"
                >
                  <ArrowLeft className="size-4" />
                  Continue Shopping
                </Link>

                <Button
                  type="button"
                  variant="ghost"
                  className="text-gray-400"
                  onClick={() => setConfirmClear(true)}
                >
                  <Trash2 className="size-4" />
                  Clear all items
                </Button>
              </div>
            </section>

            {/* Order Summary */}
            <aside className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="bg-gradient-to-r from-green-600 to-green-700 px-5 py-4 text-white">
                <h2 className="flex items-center gap-2 text-lg font-semibold">
                  <LockKeyhole className="size-4" />
                  Order Summary
                </h2>

                <p className="mt-1 text-sm text-white/90">
                  {count} items in your cart
                </p>
              </div>

              <div className="space-y-5 p-5">
                <div
                  className={`rounded-xl p-4 ${shipping ? "bg-gradient-to-r from-orange-50 to-amber-50" : "bg-green-50"}`}
                >
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                    <Truck
                      className={
                        shipping
                          ? "size-4 text-orange-500"
                          : "size-4 text-green-600"
                      }
                    />
                    {shipping
                      ? `Add ${currency(500 - subtotal)} EGP for free shipping`
                      : "You qualify for free shipping"}
                  </div>
                  <div
                    className={`h-2 overflow-hidden rounded-full ${shipping ? "bg-orange-100" : "bg-green-100"}`}
                  >
                    <div
                      className={`h-full rounded-full transition-all ${shipping ? "bg-gradient-to-r from-orange-400 to-amber-400" : "bg-green-500"}`}
                      style={{ width: `${shippingProgress}%` }}
                    />
                  </div>
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <dt>Subtotal</dt>
                    <dd>{currency(subtotal)} EGP</dd>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <dt>Shipping</dt>
                    <dd
                      className={shipping ? "text-gray-900" : "text-green-600"}
                    >
                      {shipping ? `${currency(shipping)} EGP` : "FREE"}
                    </dd>
                  </div>

                  <div className="flex justify-between border-t border-dashed pt-3 font-semibold text-gray-900">
                    <dt>Total</dt>

                    <dd className="text-xl">
                      {currency(subtotal + shipping)}
                      <span className="text-xs font-normal text-gray-400">
                        {" "}
                        EGP
                      </span>
                    </dd>
                  </div>
                </dl>

                <Button
                  type="button"
                  variant="outline"
                  className="h-11 w-full border-dashed text-gray-600"
                >
                  <Tag className="size-4" />
                  Apply Promo Code
                </Button>

                <Button
                  className="h-12 w-full bg-gradient-to-r from-green-600 to-green-700 text-base"
                  nativeButton={false}
                  render={
                    <Link href="/checkout">
                      <LockKeyhole className="size-4" />
                      Secure Checkout
                    </Link>
                  }
                />

                <div className="flex justify-center gap-5 text-xs text-gray-500">
                  <span className="text-green-600">
                    ♢ <span className="text-gray-500">Secure Payment</span>
                  </span>

                  <span className="text-blue-500">
                    ▣ <span className="text-gray-500">Fast Delivery</span>
                  </span>
                </div>

                <Link
                  href="/products"
                  className="block pt-1 text-center text-sm text-green-700"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
      <AlertDialog
        open={confirmClear || confirmRemoveProductId !== null}
        onOpenChange={(open) => {
          if (!open) {
            setConfirmClear(false);
            setConfirmRemoveProductId(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogTitle>
            {confirmClear ? "Clear your cart?" : "Remove this item?"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {confirmClear
              ? "This will remove every item from your cart."
              : "This product will be removed from your cart."}
          </AlertDialogDescription>
          <div className="mt-5 flex justify-end gap-2">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                if (confirmClear) await clearCart();
                else if (confirmRemoveProductId)
                  await removeProductFromCart(confirmRemoveProductId);
                setConfirmClear(false);
                setConfirmRemoveProductId(null);
                router.refresh();
              }}
            >
              {confirmClear ? "Clear cart" : "Remove item"}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
