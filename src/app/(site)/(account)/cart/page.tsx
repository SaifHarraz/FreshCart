
import { Suspense } from "react";

import CartPageView from "@/features/cart/components/CartPageView/CartPageView";
import { getCartUser } from "@/features/cart/actions/cart.action";

async function CartContent() {
  const cartResponse = await getCartUser();

  return (
    <CartPageView
      cart={cartResponse.data}
      numOfCartItems={cartResponse.numOfCartItems}
    />
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading cart...</div>}>
      <CartContent />
    </Suspense>
  );
}
