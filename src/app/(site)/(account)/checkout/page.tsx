import CheckoutPageView from "@/features/checkout/components/CheckoutPageView/CheckoutPageView";
import { savedAddresses } from "@/features/addresses/data/addresses.data";
import { cartItems } from "@/features/checkout/data/checkout.data";

export default function Page() {
  return <CheckoutPageView items={cartItems} addresses={savedAddresses} />;
}
