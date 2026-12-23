"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Banknote,
  Bookmark,
  Building2,
  Check,
  CreditCard,
  House,
  Info,
  LockKeyhole,
  MapPin,
  PackageCheck,
  Plus,
  ReceiptText,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Card, CardContent } from "@/components/ui/card";
import { placeOrder } from "@/features/checkout/actions/checkout.actions";
import { checkoutSchema } from "@/features/checkout/schemas/checkout.schema";
import { toast } from "@/components/ui/toast";
import { useCart } from "@/context/CartContext";
import AccountContentHeading from "@/features/account/components/AccountContentHeading/AccountContentHeading";
import AccountProductImage from "@/features/account/components/AccountProductImage/AccountProductImage";
import type {
  CheckoutFormValues,
  CheckoutPageProps,
} from "@/features/checkout/types/checkout.types";

const currency = (amount: number) =>
  new Intl.NumberFormat("en-US").format(amount);

export default function CheckoutPageView({
  cart,
  addresses,
}: CheckoutPageProps) {
  const router = useRouter();
  const { refreshCart } = useCart();
  const [shippingChoice, setShippingChoice] = useState(
    addresses[0]?._id ?? "new",
  );
  const items = cart?.data.products ?? [];
  const itemCount = cart?.numOfCartItems ?? 0;
  const subtotal = cart?.data.totalCartPrice ?? 0;
  const shipping = subtotal >= 500 ? 0 : 50;
  const address = addresses[0];
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      city: address?.city ?? "",
      details: address?.details ?? "",
      phone: address?.phone ?? "",
      postalCode: "",
      paymentMethod: "cash",
    },
  });
  const paymentMethod = useWatch({
    control: form.control,
    name: "paymentMethod",
  });

  async function submitOrder(values: CheckoutFormValues) {
    form.clearErrors("root.server");
    try {
      const result = await placeOrder(cart?.cartId ?? "", values);
      if (!result?.success) {
        for (const [name, message] of Object.entries(
          result?.fieldErrors ?? {},
        )) {
          if (["city", "details", "phone"].includes(name))
            form.setError(name as "city" | "details" | "phone", { message });
        }
        form.setError("root.server", {
          message:
            result?.message ?? "Unable to place your order. Please try again.",
        });
        toast.add({
          title: "Order failed",
          description: result.message,
          type: "error",
        });
        return;
      }
      toast.add({
        title: "Order placed",
        description: result.message,
        type: "success",
      });
      if (paymentMethod === "online" && result.url) {
        window.location.assign(result.url);
        return;
      }
      await refreshCart();
      router.push("/orders");
      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to place your order. Please try again.";
      form.setError("root.server", { message });
      toast.add({ title: "Order failed", description: message, type: "error" });
    }
  }

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto w-full max-w-screen-2xl px-4 py-7 md:py-8">
        <AccountContentHeading
          title="Complete Your Order"
          description="Review your items and complete your purchase"
          icon={ReceiptText}
          action={
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 text-sm text-green-700"
            >
              <ArrowLeft className="size-4" /> Back to Cart
            </Link>
          }
        />

        <form
          className="w-full min-w-0"
          onSubmit={form.handleSubmit(submitOrder, (errors) =>
            toast.add({
              title: "Order failed",
              description:
                errors[Object.keys(errors)[0] as keyof typeof errors]
                  ?.message ??
                "Please check the highlighted fields and try again.",
              type: "error",
            }),
          )}
          noValidate
        >
          <div className="mt-8 grid w-full min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-3">
            <div className="min-w-0 space-y-6 lg:col-span-2">
              <Card className="rounded-2xl border border-gray-100 py-0 shadow-sm ring-0">
                <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 text-white">
                  <h2 className="flex items-center gap-2 text-lg font-bold">
                    <House className="size-5" /> Shipping Address
                  </h2>
                  <p className="mt-1 text-sm text-green-100">
                    Where should we deliver your order?
                  </p>
                </div>

                <CardContent className="min-w-0 space-y-5 p-4 sm:p-6">
                  <div className="border-b border-gray-100 pb-5">
                    <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-800">
                      <Bookmark className="size-4 text-green-700" />
                      Saved Addresses
                    </h3>

                    <div className="space-y-3">
                      <p className="text-sm font-medium text-gray-600">
                        Select a saved address or enter a new one below
                      </p>

                      {addresses.map((savedAddress) => {
                        const isSelected = shippingChoice === savedAddress._id;

                        return (
                          <button
                            key={savedAddress._id}
                            type="button"
                            onClick={() => {
                              setShippingChoice(savedAddress._id);
                              form.setValue("city", savedAddress.city);
                              form.setValue("details", savedAddress.details);
                              form.setValue("phone", savedAddress.phone);
                            }}
                            aria-pressed={isSelected}
                            className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border-2 p-4 text-left transition-all duration-200 ${
                              isSelected
                                ? "border-green-500 bg-green-50"
                                : "border-gray-200 hover:border-green-200 hover:bg-gray-50"
                            }`}
                          >
                            <span
                              className={`flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                isSelected
                                  ? "bg-green-500 text-white"
                                  : "bg-gray-100 text-gray-500"
                              }`}
                            >
                              <MapPin className="size-5" />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block font-semibold text-gray-900">
                                {savedAddress.name}
                              </span>

                              <span className="mt-0.5 block line-clamp-1 text-sm text-gray-600">
                                {savedAddress.details}
                              </span>

                              <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                                <span className="inline-flex items-center gap-1">
                                  <span aria-hidden="true">☎</span>
                                  {savedAddress.phone}
                                </span>

                                <span className="inline-flex items-center gap-1">
                                  <Building2 className="size-3" />
                                  {savedAddress.city}
                                </span>
                              </span>
                            </span>
                          </button>
                        );
                      })}

                      <Button
                        type="button"
                        aria-pressed={shippingChoice === "new"}
                        onClick={() => {
                          setShippingChoice("new");
                          form.setValue("city", "");
                          form.setValue("details", "");
                          form.setValue("phone", "");
                        }}
                        className={`flex h-auto w-full items-center justify-start gap-3 rounded-xl border-2 border-dashed bg-transparent p-4 text-left whitespace-normal transition-all duration-200 ${
                          shippingChoice === "new"
                            ? "border-green-500 text-green-700 hover:bg-gray-50"
                            : "border-gray-200 text-gray-700 hover:border-green-200 hover:bg-gray-50"
                        }`}
                      >
                        <span
                          className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                            shippingChoice === "new"
                              ? "bg-green-500 text-white"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          <Plus className="size-5" />
                        </span>

                        <span>
                          <span className="block font-semibold">
                            Use a different address
                          </span>
                          <span className="mt-0.5 block text-xs font-normal text-gray-500">
                            Enter a new shipping address manually
                          </span>
                        </span>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-blue-700">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
                      <Info className="size-4 text-blue-600" />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-blue-800">
                        Delivery Information
                      </span>
                      <span className="mt-0.5 block text-xs text-blue-600">
                        {shippingChoice === "new"
                          ? "Please ensure your address is accurate for smooth delivery."
                          : "Using your saved address. You can edit the details below if needed."}
                      </span>
                    </span>
                  </div>

                  <FieldGroup className="gap-4">
                    <Controller
                      name="city"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field
                          data-invalid={fieldState.invalid}
                          className="gap-2"
                        >
                          <FieldLabel
                            htmlFor={field.name}
                            className="font-semibold text-gray-700"
                          >
                            City <span className="text-red-500">*</span>
                          </FieldLabel>
                          <Input
                            {...field}
                            onChange={(event) => {
                              field.onChange(event);
                              setShippingChoice("new");
                            }}
                            id={field.name}
                            placeholder="e.g. Cairo, Alexandria, Giza"
                            className="h-12 rounded-xl border-2 px-4 focus-visible:ring-green-100"
                            aria-invalid={fieldState.invalid}
                          />
                          <FieldError errors={[fieldState.error]} />
                        </Field>
                      )}
                    />
                    <Controller
                      name="details"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field
                          data-invalid={fieldState.invalid}
                          className="gap-2"
                        >
                          <FieldLabel
                            htmlFor={field.name}
                            className="font-semibold text-gray-700"
                          >
                            Street Address{" "}
                            <span className="text-red-500">*</span>
                          </FieldLabel>
                          <Textarea
                            {...field}
                            onChange={(event) => {
                              field.onChange(event);
                              setShippingChoice("new");
                            }}
                            id={field.name}
                            placeholder="Street name, building number, floor, apartment..."
                            aria-invalid={fieldState.invalid}
                            className="min-h-24 w-full resize-y rounded-xl border-2 border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-green-500 focus-visible:ring-3 focus-visible:ring-green-100"
                          />
                          <FieldError errors={[fieldState.error]} />
                        </Field>
                      )}
                    />
                    <Controller
                      name="phone"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field
                          data-invalid={fieldState.invalid}
                          className="gap-2"
                        >
                          <FieldLabel
                            htmlFor={field.name}
                            className="font-semibold text-gray-700"
                          >
                            Phone Number <span className="text-red-500">*</span>
                          </FieldLabel>
                          <Input
                            {...field}
                            onChange={(event) => {
                              field.onChange(event);
                              setShippingChoice("new");
                            }}
                            id={field.name}
                            type="tel"
                            autoComplete="tel"
                            placeholder="01xxxxxxxxx"
                            className="h-12 rounded-xl border-2 px-4 focus-visible:ring-green-100"
                            aria-invalid={fieldState.invalid}
                          />
                          <span className="text-right text-xs text-gray-400">
                            Egyptian numbers only
                          </span>
                          <FieldError errors={[fieldState.error]} />
                        </Field>
                      )}
                    />
                  </FieldGroup>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border border-gray-100 py-0 shadow-sm ring-0">
                <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 text-white">
                  <h2 className="flex items-center gap-2 text-lg font-bold">
                    <CreditCard className="size-5" /> Payment Method
                  </h2>
                  <p className="mt-1 text-sm text-green-100">
                    Choose how you’d like to pay
                  </p>
                </div>
                <CardContent className="space-y-4 p-6">
                  <fieldset className="space-y-3">
                    <legend className="sr-only">Choose payment method</legend>
                    <Controller
                      name="paymentMethod"
                      control={form.control}
                      render={({ field }) => (
                        <>
                          <button
                            type="button"
                            aria-pressed={field.value === "cash"}
                            onClick={() => field.onChange("cash")}
                            className={`group flex w-full items-center gap-4 rounded-xl border-2 p-5 text-left transition-all ${field.value === "cash" ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-green-200 hover:bg-gray-50"}`}
                          >
                            <span
                              className={`flex size-14 shrink-0 items-center justify-center rounded-xl ${field.value === "cash" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-500"}`}
                            >
                              <Banknote className="size-6" />
                            </span>
                            <span className="flex-1">
                              <span
                                className={`block font-bold ${field.value === "cash" ? "text-green-700" : "text-gray-900"}`}
                              >
                                Cash on Delivery
                              </span>
                              <span className="mt-0.5 block text-sm font-normal text-gray-500">
                                Pay when your order arrives at your doorstep
                              </span>
                            </span>
                            <span
                              className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 ${field.value === "cash" ? "border-green-500 bg-green-500 text-white" : "border-gray-200"}`}
                            >
                              {field.value === "cash" && (
                                <Check className="size-4" />
                              )}
                            </span>
                          </button>
                          <button
                            type="button"
                            aria-pressed={field.value === "online"}
                            onClick={() => field.onChange("online")}
                            className={`group flex w-full items-center gap-4 rounded-xl border-2 p-5 text-left transition-all ${field.value === "online" ? "border-green-500 bg-gradient-to-r from-green-50 to-blue-50 shadow-sm" : "border-gray-200 hover:border-green-200 hover:bg-gray-50"}`}
                          >
                            <span
                              className={`flex size-14 shrink-0 items-center justify-center rounded-xl ${field.value === "online" ? "bg-gradient-to-br from-green-500 to-blue-600 text-white shadow-lg shadow-green-500/20" : "bg-gray-100 text-gray-500"}`}
                            >
                              <CreditCard className="size-6" />
                            </span>
                            <span className="flex-1">
                              <span
                                className={`block font-bold ${field.value === "online" ? "text-green-700" : "text-gray-900"}`}
                              >
                                Pay Online
                              </span>
                              <span className="mt-0.5 block text-sm font-normal text-gray-500">
                                Secure payment with Credit/Debit Card via Stripe
                              </span>
                              <span className="mt-2 block text-xs font-semibold text-blue-700">
                                VISA　● Mastercard　▰ AMEX
                              </span>
                            </span>
                            <span
                              className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 ${field.value === "online" ? "border-green-500 bg-green-500 text-white" : "border-gray-200"}`}
                            >
                              {field.value === "online" && (
                                <Check className="size-4" />
                              )}
                            </span>
                          </button>
                        </>
                      )}
                    />
                  </fieldset>
                  <div className="mt-4 flex items-center gap-3 rounded-xl border border-green-100 bg-gradient-to-r from-green-50 to-emerald-50 p-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-100">
                      <ShieldCheck className="size-5 text-green-600" />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-green-800">
                        Secure &amp; Encrypted
                      </span>
                      <span className="mt-0.5 block text-xs text-green-600">
                        Your payment info is protected with 256-bit SSL
                        encryption
                      </span>
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <aside className="min-w-0 lg:col-span-1">
              <Card className="sticky top-4 rounded-2xl border border-gray-100 py-0 shadow-sm ring-0">
                <div className="min-w-0 bg-gradient-to-r from-green-600 to-green-700 px-4 py-4 text-white sm:px-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold">
                    <LockKeyhole className="size-4" /> Order Summary
                  </h2>
                  <p className="mt-1 text-sm text-green-100">
                    {itemCount} {itemCount === 1 ? "item" : "items"}
                  </p>
                </div>
                <CardContent className="min-w-0 space-y-4 p-4 sm:p-6">
                  <div className="mb-5 max-h-56 space-y-3 overflow-y-auto pr-1">
                    {items.map((item) => (
                      <div
                        key={item._id}
                        className="flex min-w-0 items-center gap-3 rounded-xl bg-gray-50 p-3 transition-colors hover:bg-gray-100"
                      >
                        <AccountProductImage
                          src={item.product.imageCover}
                          alt={item.product.title}
                          className="size-14 shrink-0 rounded-lg border border-gray-100 bg-white p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-gray-900">
                            {item.product.title}
                          </p>
                          <p className="mt-0.5 text-xs text-gray-500">
                            {item.count} × {currency(item.price)} EGP
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-bold text-gray-900">
                          {currency(item.price * item.count)}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3 border-t border-gray-100 pt-4 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-medium">
                        {currency(subtotal)} EGP
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span className="flex items-center gap-2">
                        <Truck className="size-4 text-gray-400" /> Shipping
                      </span>
                      <span className="font-medium">
                        {shipping ? `${currency(shipping)} EGP` : "FREE"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                      <span className="text-lg font-bold text-gray-900">
                        Total
                      </span>
                      <span className="text-right">
                        <span className="text-2xl font-bold text-green-700">
                          {currency(subtotal + shipping)}
                        </span>
                        <span className="ml-1 text-sm text-gray-500">EGP</span>
                      </span>
                    </div>
                  </div>
                  {form.formState.errors.root?.server?.message && (
                    <p role="alert" className="mt-4 text-sm text-destructive">
                      {form.formState.errors.root.server.message}
                    </p>
                  )}
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting || !cart?.cartId}
                    title={
                      !cart?.cartId
                        ? "A verified cart ID is required"
                        : undefined
                    }
                    className="mt-6 h-12 w-full rounded-xl bg-gradient-to-r from-green-600 to-green-700 text-base font-bold shadow-lg shadow-green-500/20 transition-all hover:from-green-700 hover:to-green-800 active:scale-[0.98]"
                  >
                    <ShieldCheck className="size-4" />
                    {form.formState.isSubmitting
                      ? "Processing…"
                      : paymentMethod === "online"
                        ? "Proceed to Payment"
                        : "Place Order"}
                  </Button>
                  <div className="mt-4 flex items-center justify-center gap-3 border-t border-gray-100 py-3 text-[11px] text-gray-500">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="size-3.5 text-green-600" /> Secure
                    </span>
                    <span className="h-4 w-px bg-gray-200" />
                    <span className="flex items-center gap-1">
                      <Truck className="size-3.5 text-blue-600" /> Fast Delivery
                    </span>
                    <span className="h-4 w-px bg-gray-200" />
                    <span className="flex items-center gap-1">
                      <PackageCheck className="size-3.5 text-orange-500" /> Easy
                      Returns
                    </span>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </form>
      </div>
    </div>
  );
}
