import { ShieldCheck, Star, Truck } from "lucide-react";
import type { AuthBenefit, AuthTestimonial } from "../types/auth-page.types";

export const signupBenefits: AuthBenefit[] = [
  {
    title: "Premium Quality",
    description: "Premium quality products sourced from trusted suppliers.",
    icon: Star,
  },
  {
    title: "Fast Delivery",
    description: "Same-day delivery available in most areas",
    icon: Truck,
  },
  {
    title: "Secure Shopping",
    description: "Your data and payments are completely secure",
    icon: ShieldCheck,
  },
];

export const signupTestimonial: AuthTestimonial = {
  name: "Sarah Johnson",
  quote:
    "FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!",
  rating: 5,
  initials: "SJ",
};

