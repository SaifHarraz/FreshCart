import CheckoutPageView from "@/features/account/components/CheckoutPageView/CheckoutPageView";
import { cartItems, savedAddresses } from "@/features/account/data/account-page.data";

export default function Page() {
  return <CheckoutPageView items={cartItems} addresses={savedAddresses} />;
}
