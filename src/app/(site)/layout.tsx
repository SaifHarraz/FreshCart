import BenefitsStrip from "@/components/layout/BenefitsStrip/BenefitsStrip";
import Footer from "@/components/layout/Footer/Footer";
import SiteHeader from "@/components/layout/SiteHeader/SiteHeader";
import Providers from "@/shared/Providers";

export default  function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 
  return (
    <>
      <Providers>
         <SiteHeader
        cartCount={2}
        wishlistCount={3}
      />
      </Providers>

      <main>{children}</main>
         <BenefitsStrip />
      <Footer user={null} />
    </>
  );
}
