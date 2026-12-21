import { benefitItems } from "./data";

export default function BenefitsStrip() {
  return (
    <section
      aria-label="Shopping benefits"
      className="border-y border-green-100 bg-green-50"
    >
      <div className="mx-auto grid max-w-376 grid-cols-1 gap-6 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefitItems.map(({ id, title, description, icon: Icon }) => (
          <div key={id} className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-100">
              <Icon
                aria-hidden="true"
                className="size-5.5 text-[#16A34A]"
              />
            </div>

            <div>
              <h4 className="text-sm leading-5 font-semibold text-gray-900">
                {title}
              </h4>

              <p className="text-xs leading-4 font-medium text-gray-500">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}