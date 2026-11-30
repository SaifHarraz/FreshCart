import BenefitsStrip from "@/components/layout/BenefitsStrip/BenefitsStrip";
import Footer from "@/components/layout/Footer/Footer";
import SiteHeader from "@/components/layout/SiteHeader/SiteHeader";
import { getCategories } from "@/features/categories/services/categories.service";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await getCategories().catch(() => []);
  const categoryLinks = categories.map((category) => ({
    label: category.name,
    href: `/search?category=${encodeURIComponent(category._id)}`,
  }));

  return (
    <>
      <SiteHeader
        user={null}
        cartCount={2}
        wishlistCount={3}
        categories={categoryLinks}
      />

      <main>{children}</main>
         <BenefitsStrip />
      <Footer user={null} />
    </>
  );
}
