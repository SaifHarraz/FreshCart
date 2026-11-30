"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Banknote, CreditCard, House, Info, LockKeyhole, MapPin, PackageCheck, Plus, ReceiptText, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { createCashOrder } from "@/features/account/actions/checkout.actions";
import { checkoutSchema, type CheckoutFormValues } from "@/features/account/schemas/checkout.schema";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";
import AccountContentHeading from "../AccountContentHeading/AccountContentHeading";
import AccountProductImage from "../AccountProductImage/AccountProductImage";
import type { CheckoutPageProps } from "../../types/account.types";

const currency = (amount: number) => new Intl.NumberFormat("en-US").format(amount);

export default function CheckoutPageView({ items, addresses, cartId }: CheckoutPageProps) {
  const router = useRouter();
  const itemCount = items.reduce((sum, item) => sum + (item.quantity ?? 1), 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * (item.quantity ?? 1), 0);
  const address = addresses[0];
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { city: address?.city ?? "", details: address?.address ?? "", phone: address?.phone ?? "", postalCode: "", paymentMethod: "cash" },
  });

  async function submitOrder(values: CheckoutFormValues) {
    form.clearErrors("root.server");
    if (values.paymentMethod !== "cash") {
      const message = "Online payment is not available through the documented order endpoint.";
      form.setError("root.server", { message });
      showFormResultToast({ success: false, message }, { success: "Order placed", error: "Order failed", successFallback: "Your order was placed.", errorFallback: "Choose cash on delivery to place this order." });
      return;
    }
    try {
      const result = await createCashOrder(cartId ?? "", values);
      if (!result?.success) {
        for (const [name, message] of Object.entries(result?.fieldErrors ?? {})) {
          if (["city", "details", "phone"].includes(name)) form.setError(name as "city" | "details" | "phone", { message });
        }
        form.setError("root.server", { message: result?.message ?? "Unable to place your order. Please try again." });
        showFormResultToast(result, { success: "Order placed", error: "Order failed", successFallback: "Your order was placed.", errorFallback: "Unable to place your order. Please try again." });
        return;
      }
      showFormResultToast(result, { success: "Order placed", error: "Order failed", successFallback: "Your order was placed.", errorFallback: "Unable to place your order. Please try again." });
      router.push("/orders");
      router.refresh();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to place your order. Please try again.";
      form.setError("root.server", { message });
      showFormResultToast({ success: false, message }, { success: "Order placed", error: "Order failed", successFallback: "Your order was placed.", errorFallback: "Unable to place your order. Please try again." });
    }
  }

  return <div className="bg-gradient-to-b from-gray-50 to-white"><div className="mx-auto w-full max-w-screen-2xl px-4 py-7 md:py-8">
    <AccountContentHeading title="Complete Your Order" description="Review your items and complete your purchase" icon={ReceiptText} action={<Link href="/cart" className="inline-flex items-center gap-2 text-sm text-green-700"><ArrowLeft className="size-4"/>Back to Cart</Link>}/>
    <form onSubmit={form.handleSubmit(submitOrder, (errors) => showValidationToast(errors, "Order failed"))} noValidate><div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_480px] xl:gap-8">
      <div className="space-y-5">
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-green-600 to-green-700 px-5 py-4 text-white"><h2 className="flex items-center gap-2 text-lg font-semibold"><House className="size-5"/>Shipping Address</h2><p className="mt-1 text-sm">Where should we deliver your order?</p></div>
          <div className="space-y-5 p-5">
            <div><h3 className="flex items-center gap-2 font-semibold text-gray-800"><MapPin className="size-4 text-green-600"/>Saved Addresses</h3><p className="mt-1 text-sm text-gray-500">Select a saved address or enter a new one below</p></div>
            {address ? <label className="flex cursor-pointer gap-3 rounded-xl border-2 border-gray-200 p-4 has-checked:border-green-500 has-checked:bg-green-50/50"><input type="radio" name="saved-address" defaultChecked className="mt-1 accent-green-600"/><span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500"><MapPin className="size-5"/></span><span className="min-w-0"><b className="block text-gray-900">{address.name}</b><span className="mt-1 block text-sm text-gray-500">{address.city}</span><span className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">{address.phone}<span>{address.address}</span></span></span></label> : <p className="rounded-xl border border-dashed p-4 text-sm text-gray-500">No saved addresses. Enter a new delivery address below.</p>}
            <button type="button" className="flex w-full items-center gap-3 rounded-xl border-2 border-dashed border-green-400 bg-green-50 p-4 text-left text-green-700"><span className="flex size-10 items-center justify-center rounded-lg bg-green-500 text-white"><Plus className="size-5"/></span><span><b className="block">Use a different address</b><span className="text-xs text-gray-500">Enter a new shipping address manually</span></span></button>
            <div className="flex gap-3 rounded-xl border border-green-100 bg-green-50 p-4 text-blue-700"><Info className="mt-0.5 size-4 shrink-0"/><span className="text-sm"><b className="block">Delivery Information</b><span className="text-xs">Please ensure your address is accurate for smooth delivery</span></span></div>
            <div className="space-y-4">
              <FieldGroup className="gap-4">
                <Controller name="city" control={form.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-1.5"><FieldLabel htmlFor={field.name} className="text-sm font-medium text-gray-700">City <span className="text-red-500">*</span></FieldLabel><Input {...field} id={field.name} placeholder="e.g. Cairo, Alexandria, Giza" className="h-12" aria-invalid={fieldState.invalid}/><FieldError errors={[fieldState.error]}/></Field>}/>
                <Controller name="details" control={form.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-1.5"><FieldLabel htmlFor={field.name} className="text-sm font-medium text-gray-700">Street Address <span className="text-red-500">*</span></FieldLabel><textarea {...field} id={field.name} placeholder="Street name, building number, floor, apartment..." aria-invalid={fieldState.invalid} className="min-h-24 w-full resize-y rounded-lg border border-input bg-white px-3 py-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"/><FieldError errors={[fieldState.error]}/></Field>}/>
                <Controller name="phone" control={form.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-1.5"><FieldLabel htmlFor={field.name} className="text-sm font-medium text-gray-700">Phone Number <span className="text-red-500">*</span></FieldLabel><Input {...field} id={field.name} type="tel" autoComplete="tel" placeholder="01xxxxxxxxx" className="h-12" aria-invalid={fieldState.invalid}/><span className="block text-right text-xs font-normal text-gray-400">Egyptian numbers only</span><FieldError errors={[fieldState.error]}/></Field>}/>
              </FieldGroup>
            </div>
          </div>
        </section>
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-green-600 to-green-700 px-5 py-4 text-white"><h2 className="flex items-center gap-2 text-lg font-semibold"><CreditCard className="size-5"/>Payment Method</h2><p className="mt-1 text-sm">Choose how you’d like to pay</p></div>
          <fieldset className="space-y-3 p-5"><legend className="sr-only">Choose payment method</legend>
            <Controller name="paymentMethod" control={form.control} render={({ field }) => <>
            <label className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 ${field.value === "cash" ? "border-green-500 bg-gradient-to-r from-green-50 to-gray-50" : "border-gray-200"}`}><input ref={field.ref} type="radio" name={field.name} value="cash" checked={field.value === "cash"} onChange={() => field.onChange("cash")} onBlur={field.onBlur} className="accent-green-600"/><span className="flex size-12 items-center justify-center rounded-xl bg-green-500 text-white"><Banknote className="size-6"/></span><span className="flex-1"><b className="block text-green-700">Cash on Delivery</b><span className="text-sm text-gray-500">Pay when your order arrives at your doorstep</span></span>{field.value === "cash" && <span className="flex size-6 items-center justify-center rounded-full bg-green-600 text-white">✓</span>}</label>
            <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${field.value === "online" ? "border-green-500 bg-green-50" : "border-gray-200"}`}><input type="radio" name={field.name} value="online" checked={field.value === "online"} onChange={() => field.onChange("online")} onBlur={field.onBlur} className="accent-green-600"/><span className="flex size-12 items-center justify-center rounded-xl bg-gray-100 text-gray-500"><CreditCard className="size-6"/></span><span className="flex-1"><b className="block">Pay Online</b><span className="text-sm text-gray-500">Secure payment with Credit/Debit Card via Stripe</span><span className="mt-1 block text-xs font-semibold text-blue-700">VISA　● Mastercard　▰ AMEX</span></span></label>
            </>}/>
            <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-green-50 to-gray-50 p-4 text-green-700"><ShieldCheck className="size-5"/><span className="text-sm"><b className="block">Secure &amp; Encrypted</b><span className="text-xs">Your payment info is protected with 256-bit SSL encryption</span></span></div>
          </fieldset>
        </section>
      </div>
      <aside className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-5 py-4 text-white"><h2 className="flex items-center gap-2 text-lg font-semibold"><LockKeyhole className="size-4"/>Order Summary</h2><p className="mt-1 text-sm">{itemCount} items</p></div>
        <div className="p-5"><div className="max-h-60 space-y-3 overflow-y-auto">{items.map((item) => <div key={item._id} className="flex min-w-0 items-center gap-3 rounded-xl bg-gray-50 p-3"><AccountProductImage src={item.imageCover} alt={item.title} className="size-12 rounded-lg bg-white"/><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{item.title}</p><p className="text-xs text-gray-500">{item.quantity ?? 1} × {currency(item.price)} EGP</p></div><b className="text-sm">{currency(item.price * (item.quantity ?? 1))}</b></div>)}</div>
          <dl className="mt-4 space-y-3 border-t pt-4 text-sm"><div className="flex justify-between text-gray-600"><dt>Subtotal</dt><dd>{currency(subtotal)} EGP</dd></div><div className="flex justify-between border-b pb-3 text-gray-600"><dt className="flex gap-2"><Truck className="size-4"/>Shipping</dt><dd className="text-green-600">FREE</dd></div><div className="flex justify-between font-semibold"><dt>Total</dt><dd className="text-lg text-green-600">{currency(subtotal)} <span className="text-xs font-normal text-gray-400">EGP</span></dd></div></dl>
          {form.formState.errors.root?.server?.message && <p role="alert" className="mt-4 text-sm text-red-600">{form.formState.errors.root.server.message}</p>}
          <Button type="submit" disabled={form.formState.isSubmitting || !cartId} title={!cartId ? "A verified cart ID is required" : undefined} className="mt-5 h-12 w-full bg-gradient-to-r from-green-600 to-green-700"><LockKeyhole className="size-4"/>{form.formState.isSubmitting ? "Placing Order…" : "Place Order"}</Button><div className="mt-4 flex justify-between border-t pt-3 text-[11px] text-gray-500"><span className="flex items-center gap-1"><ShieldCheck className="size-3.5 text-green-600"/>Secure</span><span className="flex items-center gap-1"><Truck className="size-3.5 text-blue-600"/>Fast Delivery</span><span className="flex items-center gap-1"><PackageCheck className="size-3.5 text-orange-500"/>Easy Returns</span></div>
        </div>
      </aside>
    </div></form>
  </div></div>;
}
