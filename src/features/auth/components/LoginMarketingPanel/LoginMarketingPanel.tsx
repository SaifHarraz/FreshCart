import Image from "next/image";
import { Clock3, ShieldCheck, Truck } from "lucide-react";
import groceryPhoto from "@/assets/images/home-slider-1.d79601a8.png";

const benefits = [
  { label: "Free Delivery", icon: Truck },
  { label: "Secure Payment", icon: ShieldCheck },
  { label: "24/7 Support", icon: Clock3 },
];

export default function LoginMarketingPanel() {
  return (
    <div className="mx-auto flex w-full max-w-[620px] flex-col items-center text-center">
      <div className="relative aspect-[1.6] w-full overflow-hidden rounded-2xl bg-gray-50 shadow-md">
        <Image src={groceryPhoto} alt="Fresh produce in the FreshCart grocery store" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" priority />
      </div>
      <h2 className="mt-5 text-2xl leading-tight font-bold text-gray-800 sm:text-3xl">FreshCart - Your One-Stop Shop for Fresh Products</h2>
      <p className="mt-3 text-base leading-6 text-gray-600 sm:text-lg sm:leading-7">Join thousands of happy customers who trust FreshCart for their daily grocery needs</p>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3">
        {benefits.map(({ label, icon: Icon }) => (
          <li key={label} className="flex items-center gap-2 text-sm text-gray-500"><Icon className="size-4 text-green-600" aria-hidden="true" />{label}</li>
        ))}
      </ul>
    </div>
  );
}
