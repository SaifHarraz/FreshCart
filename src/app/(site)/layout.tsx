import BenefitsStrip from "@/components/layout/BenefitsStrip/BenefitsStrip";
import Footer from "@/components/layout/Footer/Footer";
import SiteHeader from "@/components/layout/SiteHeader/SiteHeader";
import { HeaderLink } from "@/components/layout/types";
import { getCategories } from "@/features/categories/services/categories.service";
import Providers from "@/shared/Providers";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
   const categories = await getCategories().catch(() => []);

  const categoryLinks: HeaderLink[] = categories.map((category) => ({
    label: category.name,
    href: `/search?category=${encodeURIComponent(category._id)}`,
  }));
  return (
    <>
      <Providers>
         <SiteHeader
        categories={categoryLinks}
      />

      <main>{children}</main>
         <div data-site-benefits><BenefitsStrip /></div>
      <div data-site-footer><Footer /></div>
      </Providers>
    </>
  );
}
