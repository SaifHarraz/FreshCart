import BrandGrid from "@/features/brands/components/BrandGrid/BrandGrid";
import BrandPageHeader from "@/features/brands/components/BrandPageHeader/BrandPageHeader";
import { getBrands } from "@/features/brands/services/brands.service";

export default async function Page() {
  const brands = await getBrands();

  return (
    <>
      <BrandPageHeader />

      <section className="min-h-300 bg-gray-50/50 py-6 md:py-10">
        <div className="fc-content-container">
          <BrandGrid brands={brands} />
        </div>
      </section>
    </>
  );
}
