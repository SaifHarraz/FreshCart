import Link from "next/link";
import { ArrowRight } from "lucide-react";

const promotions = [
  {
    badge: "🔥 Deal of the Day",
    title: "Fresh Organic Fruits",
    description: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    button: "Shop Now",
    href: "/products",
    gradient:
      "bg-[linear-gradient(147.34deg,#00BC7D_0%,#007A55_100%)]",
    buttonText: "text-emerald-600",
  },
  {
    badge: "✨ New Arrivals",
    title: "Exotic Vegetables",
    description:
      "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    button: "Explore Now",
    href: "/products",
    gradient:
      "bg-[linear-gradient(147.34deg,#FF8904_0%,#FF2056_100%)]",
    buttonText: "text-[#FF6900]",
  },
];

export default function HomePromotions() {
  return (
    <section className="mx-auto my-8 w-[calc(100%-32px)] max-w-368 md:w-[calc(100%-64px)]">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {promotions.map((promotion) => (
          <article
            key={promotion.code}
            className={`relative min-h-[320px] min-w-0 overflow-hidden rounded-2xl p-6 sm:p-8 md:min-h-75 ${promotion.gradient}`}
          >
            {/* Decorative circles */}
            <div className="pointer-events-none absolute -top-20 -right-20 size-40 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 size-32 rounded-full bg-white/10" />

            {/* Content */}
            <div className="relative flex min-h-[240px] min-w-0 flex-col items-start">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white sm:text-sm">
                {promotion.badge}
              </span>

              <h3 className="mt-5 max-w-full break-words text-2xl leading-8 font-bold text-white md:text-3xl md:leading-9">
                {promotion.title}
              </h3>

              <p className="mt-3 max-w-lg break-words text-sm leading-6 text-white/80 sm:text-base">
                {promotion.description}
              </p>

              <div className="mt-5 flex max-w-full flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-2xl leading-9 font-bold text-white sm:text-3xl">
                  {promotion.discount}
                </span>

                <span className="break-words text-sm text-white/70">
                  Use code:{" "}
                  <strong className="font-bold text-white">
                    {promotion.code}
                  </strong>
                </span>
              </div>

              <Link
                href={promotion.href}
                className={`mt-auto inline-flex max-w-full items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/90 sm:px-6 sm:text-base ${promotion.buttonText}`}
              >
                {promotion.button}
                <ArrowRight size={20} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}