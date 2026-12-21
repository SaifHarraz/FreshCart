import { Suspense } from "react";
import AddressesPageView from "@/features/addresses/components/AddressesPageView/AddressesPageView";
import { getAddresses } from "@/features/addresses/actions/addresses.actions";

async function AddressesContent() {
  const response = await getAddresses();
  return <AddressesPageView addresses={response?.data ?? []} />;
}

export default function Page() {
  return <Suspense fallback={<section className="min-h-[60vh] animate-pulse"><div className="mb-6 h-9 w-56 rounded bg-gray-200"/><div className="space-y-4">{[0, 1].map((row) => <div key={row} className="h-36 rounded-2xl border border-gray-100 bg-white"/>)}</div></section>}><AddressesContent /></Suspense>;
}
