
import { Suspense } from "react";

import CartPageView from "@/features/cart/components/CartPageView/CartPageView";
import { getCartUser } from "@/features/cart/actions/cart.action";

async function CartContent() {
  const cartResponse = await getCartUser();

  return (
    <CartPageView
      cart={cartResponse?.data ?? null}
      numOfCartItems={cartResponse?.numOfCartItems ?? 0}
      apiTokenAvailable={!!cartResponse}
    />
  );
}

export default function Page() {
  return (
      <Suspense fallback={<div className="mx-auto max-w-screen-2xl animate-pulse px-4 py-8"><div className="h-8 w-52 rounded bg-gray-200"/><div className="mt-8 grid gap-6 lg:grid-cols-[1fr_480px]"><div className="space-y-3">{[0,1,2].map((row) => <div key={row} className="h-40 rounded-2xl bg-gray-100"/>)}</div><div className="h-80 rounded-2xl bg-gray-100"/></div></div>}>
      <CartContent />
    </Suspense>
  );
}
