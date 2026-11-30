import CartPageView from "@/features/account/components/CartPageView/CartPageView";
import { cartItems } from "@/features/account/data/account-page.data";

export default function Page() {
  return <CartPageView items={cartItems} />;
}
