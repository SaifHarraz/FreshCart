import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type AccountPageHeroProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export default function AccountPageHero({ title, description, icon: Icon }: AccountPageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-green-600 via-[#00C875] to-emerald-400 text-white">
      <div className="mx-auto w-full max-w-screen-2xl px-4 py-6 md:py-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/90">
          <Link href="/" className="hover:text-white">Home</Link><span>/</span><span>My Account</span>
        </nav>
        <div className="mt-5 flex items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white/20 sm:size-16"><Icon className="size-7 sm:size-8" /></span>
          <div><h1 className="text-2xl leading-8 font-bold sm:text-3xl">{title}</h1><p className="mt-1 text-sm text-white/90 sm:text-base">{description}</p></div>
        </div>
      </div>
    </section>
  );
}
