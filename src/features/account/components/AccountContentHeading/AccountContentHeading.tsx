import Link from "next/link";
import type { AccountContentHeadingProps } from "../../types/account.types";

export default function AccountContentHeading({ title, description, icon: Icon, action }: AccountContentHeadingProps) {
  return <>
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500"><Link href="/" className="hover:text-green-700">Home</Link><span>/</span><span className="text-gray-800">{title}</span></nav>
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white shadow-sm"><Icon className="size-7" /></span>
      <div className="min-w-0 flex-1"><h1 className="text-2xl leading-8 font-bold text-gray-900 sm:text-3xl">{title}</h1>{description && <p className="mt-1 text-sm text-gray-500 sm:text-base">{description}</p>}</div>
      {action && <div className="w-full sm:w-auto">{action}</div>}
    </div>
  </>;
}
