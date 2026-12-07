import CartPageView from "@/features/account/components/CartPageView/CartPageView";
import {  getCartUser } from '@/features/account/actions/cart.action';

export default async function Page() {
  const cartResponse = await getCartUser();

  return (
    <CartPageView
      cart={cartResponse.data}
      numOfCartItems={cartResponse.numOfCartItems}
    />
  );
}
