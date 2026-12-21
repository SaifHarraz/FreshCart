"use client";

import AddToCartButton from "@/components/shared/AddToCartButton";
import RemoveFromCartButton from "@/components/shared/RemoveFromCartButton";
import { useCart } from "@/context/CartContext";
import { usePathname } from "next/navigation";

interface ProductCartActionProps {
  productId: string;
  isInStock:boolean;
  compact?: boolean;
}

export default function ProductCartAction({
  productId,isInStock,compact = false
}: ProductCartActionProps) {
  const {
    cartItemsIDs,
  } = useCart();

  const isAdded = cartItemsIDs.includes(productId);
    const pathname = usePathname();
  const isProductDetailsPage = pathname.startsWith("/products/") && !compact;
  return isAdded && isProductDetailsPage ? (
    <RemoveFromCartButton
                  productId={productId}
                  isProductDetailsPage={isProductDetailsPage}
                />
  ) : (
    <AddToCartButton
                  productId={productId}
                  isProductDetailsPage={isProductDetailsPage}
                  isInStock={isInStock}
                />
  );
}
