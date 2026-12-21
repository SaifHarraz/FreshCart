import Image from "next/image";
import { Star } from "lucide-react";
import type { AuthMarketingPanelProps } from "../../types/auth-page.types";

export default function AuthMarketingPanel({
  title,
  description,
  benefits,
  testimonial,
  image,
}: AuthMarketingPanelProps) {
  return (
    <div className="mx-auto flex w-full max-w-[620px] flex-col gap-6 text-center md:gap-5">
      {image && (
        <div className="relative mx-auto aspect-[1.6] w-full overflow-hidden rounded-2xl bg-gray-50 shadow-md">
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </div>
      )}
      <div>
        <h1 className="text-3xl leading-tight font-bold text-gray-800 sm:text-4xl">{title}</h1>
        <p className="mt-3 text-base leading-6 text-gray-600 sm:text-lg sm:leading-7">{description}</p>
      </div>
      <ul className="grid gap-5 text-left sm:grid-cols-1">
        {benefits.map(({ title: benefitTitle, description: benefitDescription, icon: Icon }) => (
          <li key={benefitTitle} className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
              <Icon className="size-5 fill-current" aria-hidden="true" />
            </span>
            <span className="min-w-0 pt-0.5">
              <span className="block font-semibold text-gray-800">{benefitTitle}</span>
              {benefitDescription && <span className="mt-1 block text-sm leading-5 text-gray-600">{benefitDescription}</span>}
            </span>
          </li>
        ))}
      </ul>
      {testimonial && (
        <figure className="rounded-lg border border-gray-100 bg-white p-4 text-left shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-semibold text-green-700" aria-hidden="true">
              {testimonial.initials}
            </span>
            <figcaption>
              <span className="block text-sm font-medium text-gray-700">{testimonial.name}</span>
              <span className="mt-1 flex gap-0.5 text-yellow-400" aria-label={`${testimonial.rating} out of 5 stars`}>
                {Array.from({ length: testimonial.rating }, (_, index) => <Star key={index} className="size-4 fill-current" aria-hidden="true" />)}
              </span>
            </figcaption>
          </div>
          <blockquote className="mt-3 text-sm leading-6 text-gray-600 italic">&ldquo;{testimonial.quote}&rdquo;</blockquote>
        </figure>
      )}
    </div>
  );
}
