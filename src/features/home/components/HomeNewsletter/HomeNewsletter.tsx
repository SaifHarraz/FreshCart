"use client";
import {
  Apple,
  ArrowRight,
  Leaf,
  Mail,
  Play,
  Star,
  Tag,
  Truck,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError } from "@/components/ui/field";
import { newsletterSchema, type NewsletterFormValues } from "@/features/home/schemas/newsletter.schema";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const benefits = [
  { label: "Fresh Picks Weekly", icon: Leaf },
  { label: "Free Delivery Codes", icon: Truck },
  { label: "Members-Only Deals", icon: Tag },
];

export default function HomeNewsletter() {
  const form = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  function onSubmit() {
    const message = "Newsletter subscriptions are not connected to the API yet.";
    form.setError("root.server", {
      message,
    });
    toast.add({ title: "Subscription unavailable", description: message, type: "error" });
  }

  return (
    <section className="w-full bg-[linear-gradient(to_bottom,#FFFFFF_0%,#F9FAFB_100%)] px-4 py-16 md:px-8">
      <div
        className="
          relative mx-auto max-w-368 rounded-[40px] border
          border-emerald-100/50 p-px
          shadow-[0px_25px_50px_-12px_rgba(0,188,125,0.1)]
        "
      >
        <div
          className="
            relative isolate overflow-hidden rounded-[39px]
            bg-[linear-gradient(106.6deg,#F3F4F6_0%,#FFFFFF_50%,#FEF2F2_100%)]
            md:bg-[linear-gradient(148.47deg,#F3F4F6_0%,#FFFFFF_50%,#FEF2F2_100%)]
            xl:bg-[linear-gradient(161deg,#F3F4F6_0%,#FFFFFF_50%,#FEF2F2_100%)]
          "
        >
          {/* Main card decorative gradients */}
          <div
            className="
              pointer-events-none absolute -top-40.25 -right-20.25
              size-80 rounded-full
              bg-[linear-gradient(135deg,rgba(164,244,207,0.4)_0%,rgba(164,244,207,0)_100%)]
              blur-[32px]
            "
          />

          <div
            className="
              pointer-events-none absolute -bottom-32.25 -left-16.25
              size-64 rounded-full
              bg-[linear-gradient(45deg,rgba(150,247,228,0.3)_0%,rgba(150,247,228,0)_100%)]
              blur-[32px]
            "
          />

          {/* Main content */}
          <div
            className="
              relative flex flex-col gap-8 p-8
              lg:grid lg:grid-cols-[minmax(0,1.53fr)_minmax(0,1fr)]
              lg:items-start lg:gap-8 lg:p-14
            "
          >
            {/* Newsletter content */}
            <div className="flex min-w-0 flex-col gap-6">
              {/* Newsletter heading */}
              <div className="flex items-center gap-4">
                <div
                  className="
                    flex size-14 shrink-0 items-center justify-center
                    rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500
                    text-white
                    shadow-[0px_10px_15px_-3px_rgba(0,188,125,0.3)]
                  "
                >
                  <Mail size={25} />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold tracking-wide text-emerald-600">
                    NEWSLETTER
                  </span>

                  <span className="text-xs font-medium text-gray-500">
                    50,000+ subscribers
                  </span>
                </div>
              </div>

              {/* Title and description */}
              <div className="flex flex-col gap-3">
                <h2
                  className="
                    text-3xl leading-snug font-bold text-gray-900
                    xl:text-4xl xl:leading-snug
                  "
                >
                  Get the Freshest Updates{" "}
                  <span className="text-emerald-600">Delivered Free</span>
                </h2>

                <p className="text-base leading-7 font-medium text-gray-500 xl:text-lg">
                  Weekly recipes, seasonal offers &amp; exclusive member perks.
                </p>
              </div>

              {/* Benefits */}
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                {benefits.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="
                      flex h-12.5 shrink-0 items-center gap-2.5
                      rounded-full border border-emerald-100
                      bg-white/80 px-4.25 py-2.75
                      shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]
                      backdrop-blur-xs
                    "
                  >
                    <span
                      className="
                        flex size-7 shrink-0 items-center justify-center
                        rounded-full bg-emerald-100 text-emerald-600
                      "
                    >
                      <Icon size={15} fill="currentColor" />
                    </span>

                    <span className="whitespace-nowrap text-sm font-medium text-gray-700">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Subscribe form */}
              <form className="pt-2" noValidate onSubmit={form.handleSubmit(onSubmit, (errors) => toast.add({ title: "Subscription failed", description: errors[Object.keys(errors)[0] as keyof typeof errors]?.message ?? "Please check the highlighted fields and try again.", type: "error" }))}>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Controller name="email" control={form.control} render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="min-w-0 flex-1 gap-1">
                      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                      <Input
                        {...field}
                        id="newsletter-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        aria-invalid={fieldState.invalid}
                        className="h-15 min-w-0 flex-1 rounded-2xl border-2 border-gray-200 bg-white px-5.5 text-sm text-gray-700 shadow-sm outline-none placeholder:text-[#98A2B3] focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      />
                      <FieldError errors={[fieldState.error]}/>
                    </Field>
                  )}/>

                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="
                      flex h-15 shrink-0 items-center justify-center
                      gap-3 rounded-2xl
                      bg-gradient-to-r from-emerald-600 to-emerald-500
                      px-8 text-base font-semibold text-white
                      shadow-[0px_10px_15px_-3px_rgba(0,188,125,0.25)]
                      transition hover:brightness-95
                    "
                  >
                    Subscribe
                    <ArrowRight size={18} />
                  </Button>
                </div>

                <p className="mt-3 pl-1 text-xs text-[#98A2B3]">
                  ✨ Unsubscribe anytime. No spam, ever.
                </p>
              </form>

              {form.formState.errors.root?.server?.message && (
                <p role="status" className="text-sm text-amber-700">
                  {form.formState.errors.root.server.message}
                </p>
              )}
            </div>

            {/* App promotion */}
            <div
              className="
                min-w-0
                lg:border-l lg:border-emerald-100 lg:pl-8.25
              "
            >
              <div
                className="
                  relative flex min-h-[445.5px] w-full flex-col
                  justify-between overflow-hidden rounded-[24px]
                  bg-[linear-gradient(123deg,#101828_0%,#1E2939_100%)]
                  p-8 text-white
                  xl:min-h-[392.75px]
                "
              >
                {/* App card decorative gradients */}
                <div
                  className="
                    pointer-events-none absolute -top-16 -right-16
                    size-32 rounded-full bg-emerald-500/20 blur-[20px]
                  "
                />

                <div
                  className="
                    pointer-events-none absolute -bottom-12 -left-12
                    size-24 rounded-full bg-emerald-500/20 blur-[20px]
                  "
                />

                {/* App card content */}
                <div className="relative">
                  <span
                    className="
                      inline-flex items-center rounded-full
                      border border-emerald-500/30
                      bg-emerald-500/20 px-3.25 py-1.75
                      text-xs font-semibold text-emerald-400
                    "
                  >
                    📱 MOBILE APP
                  </span>

                  <h3 className="mt-5 text-2xl leading-8 font-bold">
                    Shop Faster on Our App
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-gray-400">
                    Get app-exclusive deals &amp; 15% off your first order.
                  </p>

                  {/* Store buttons */}
                  <div className="mt-7 flex flex-col gap-3">
                    <a
                      href="#"
                      className="
                        flex items-center gap-3 rounded-xl
                        border border-white/10 bg-white/10
                        px-4.25 py-3.25
                        backdrop-blur-xs transition
                        hover:bg-white/15
                      "
                    >
                      <Apple size={25} fill="white" />

                      <span className="flex flex-col">
                        <span className="text-[10px] text-gray-400">
                          DOWNLOAD ON
                        </span>

                        <span className="text-sm font-semibold">
                          App Store
                        </span>
                      </span>
                    </a>

                    <a
                      href="#"
                      className="
                        flex items-center gap-3 rounded-xl
                        border border-white/10 bg-white/10
                        px-4.25 py-3.25
                        backdrop-blur-xs transition
                        hover:bg-white/15
                      "
                    >
                      <Play size={25} fill="white" />

                      <span className="flex flex-col">
                        <span className="text-[10px] text-gray-400">
                          GET IT ON
                        </span>

                        <span className="text-sm font-semibold">
                          Google Play
                        </span>
                      </span>
                    </a>
                  </div>
                </div>

                {/* Rating */}
                <div className="relative mt-5 flex items-center gap-2">
                  <div className="flex text-[#FACC15]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        size={14}
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </div>

                  <span className="text-xs text-gray-400">
                    4.9 · 100K+ downloads
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
