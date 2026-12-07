import AddressesPageView from "@/features/addresses/components/AddressesPageView/AddressesPageView";
import { savedAddresses } from "@/features/addresses/data/addresses.data";

export default function Page() {
  return <AddressesPageView addresses={savedAddresses} />;
}
