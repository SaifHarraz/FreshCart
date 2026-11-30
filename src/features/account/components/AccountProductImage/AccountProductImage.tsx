import Image from "next/image";
import { Package } from "lucide-react";
import type { AccountProductImageProps } from "../../types/account.types";

export default function AccountProductImage({ src, alt, className = "" }: AccountProductImageProps) {
  return <div className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50 ${className}`}>
    {src ? <Image src={src} alt={alt} fill unoptimized sizes="96px" className="object-contain p-2" /> : <Package aria-hidden="true" className="size-7 text-gray-300" />}
  </div>;
}
