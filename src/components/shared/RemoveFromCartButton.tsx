"use client";

import { Button } from "../ui/button";
import { Minus } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface RemoveFromCartButtonProps {
  productId: string;
  isProductDetailsPage: boolean;
}

export default function RemoveFromCartButton({
  productId,
  isProductDetailsPage,
}: RemoveFromCartButtonProps) {
  const { removeProductFromCart } = useCart();

  return (
  !isProductDetailsPage?(
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Remove from cart"
        className="size-10 shrink-0 rounded-full text-white bg-red-600 hover:bg-red-700"
        onClick={()=> removeProductFromCart(productId)}
      >
          <Minus className="size-5" />
      </Button>
    ):
      <Button
      type="button"
      className={`h-12 text-sm font-semibold text-white bg-red-600 hover:bg-red-700`}
      onClick={() =>removeProductFromCart(productId)}
    >
        <>
          <Minus className="size-4" />
          Remove from Cart
        </>
     
    </Button>
  );
}