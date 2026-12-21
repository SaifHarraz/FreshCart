import Link from "next/link";
import { ChevronRight, MapPin, Settings } from "lucide-react";
import type { AccountNavigationProps } from "../../types/account.types";

const links = [
  { id: "addresses" as const, href: "/profile/addresses", label: "My Addresses", icon: MapPin },
  { id: "settings" as const, href: "/profile/settings", label: "Settings", icon: Settings },
];

export default function AccountNavigation({ active }: AccountNavigationProps) {
  return (
    <nav aria-label="My account" className="h-fit rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
      <h2 className="border-b border-gray-100 px-2 py-3 text-base font-semibold text-gray-900">My Account</h2>
      <div className="space-y-1 py-2">
        {links.map(({ id, href, label, icon: Icon }) => {
          const selected = active === id;
          return <Link key={id} href={href} aria-current={selected ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${selected ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50"}`}>
            <span className={`flex size-9 items-center justify-center rounded-lg ${selected ? "bg-green-500 text-white" : "bg-gray-100 text-gray-500"}`}><Icon className="size-4" /></span>{label}<ChevronRight className={`ml-auto size-4 ${selected ? "text-green-600" : "text-gray-400"}`} />
          </Link>;
        })}
      </div>
    </nav>
  );
}
