import AddressesPageView from "@/features/account/components/AddressesPageView/AddressesPageView";
import { savedAddresses } from "@/features/account/data/account-page.data";

export default function Page() {
  return <AddressesPageView addresses={savedAddresses} />;
}
