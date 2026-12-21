import type { AuthPageLayoutProps } from "../../types/auth-page.types";

export default function AuthPageLayout({
  marketing,
  children,
  showMarketingOnMobile = false,
}: AuthPageLayoutProps) {
  return (
    <div className="mx-auto grid min-h-[560px] w-full max-w-screen-2xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:gap-10 md:py-14 lg:gap-12 lg:px-8">
      <aside className={showMarketingOnMobile ? "min-w-0" : "hidden min-w-0 md:block"}>
        {marketing}
      </aside>
      <section className="mx-auto w-full max-w-[620px] rounded-2xl bg-white px-5 py-8 shadow-lg sm:px-8 sm:py-10 md:px-8 lg:px-10">
        {children}
      </section>
    </div>
  );
}
