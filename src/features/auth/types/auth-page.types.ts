import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type AuthPageLayoutProps = {
  marketing: ReactNode;
  children: ReactNode;
  showMarketingOnMobile?: boolean;
};

export type AuthBenefit = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type AuthTestimonial = {
  name: string;
  quote: string;
  rating: number;
  initials: string;
};

export type AuthMarketingPanelProps = {
  title: ReactNode;
  description: string;
  benefits: AuthBenefit[];
  testimonial?: AuthTestimonial;
  image?: { src: string; alt: string };
};
