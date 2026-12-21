import { Suspense } from "react";
import CheckoutPageView from "@/features/checkout/components/CheckoutPageView/CheckoutPageView";
import { getAddresses } from "@/features/addresses/actions/addresses.actions";
import { getCartUser } from "@/features/cart/actions/cart.action";

async function CheckoutContent() {
  const [cartResponse, addressResponse] = await Promise.all([getCartUser(), getAddresses()]);
  return <CheckoutPageView cart={cartResponse} addresses={addressResponse?.data ?? []} />;
}

export default function Page() {
  return <Suspense fallback={<div className="mx-auto max-w-screen-2xl animate-pulse px-4 py-8"><div className="h-8 w-60 rounded bg-gray-200"/><div className="mt-8 grid gap-6 lg:grid-cols-[1fr_480px]"><div className="space-y-5"><div className="h-[30rem] rounded-2xl bg-gray-100"/><div className="h-56 rounded-2xl bg-gray-100"/></div><div className="h-[32rem] rounded-2xl bg-gray-100"/></div></div>}><CheckoutContent /></Suspense>;
}
