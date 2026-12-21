"use client";

import { usePathname } from "next/navigation";
import { UserRound } from "lucide-react";
import AccountPageHero from "@/features/account/components/AccountPageHero/AccountPageHero";
import AccountNavigation from "@/features/account/components/AccountNavigation/AccountNavigation";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const addressesPage = usePathname() === "/profile/addresses";

  return <>
    <AccountPageHero title="My Account" description="Manage your addresses and account settings" icon={UserRound}/>
    <div className="min-h-screen bg-gray-50/70 px-4 py-8">
      <div className="mx-auto grid w-full max-w-screen-2xl gap-6 md:grid-cols-[288px_minmax(0,1fr)] md:gap-8">
        <AccountNavigation active={addressesPage ? "addresses" : "settings"}/>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  </>;
}
