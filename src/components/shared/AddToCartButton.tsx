"use client"
import { Button } from "../ui/button";
import { Check, LoaderCircle, Plus, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";


interface AddToCartButtonProps {
  productId: string;
  isProductDetailsPage:boolean;
  isInStock:boolean

}
  
export default function AddToCartButton({productId,isProductDetailsPage,isInStock}:AddToCartButtonProps) {
    const {addProductToCart}=useCart();
    const [pending, setPending] = useState(false);
    const [added, setAdded] = useState(false);
    async function add() {
      setPending(true);
      const success = await addProductToCart(productId);
      setPending(false);
      if (success) {
        setAdded(true);
        window.setTimeout(() => setAdded(false), 2000);
      }
    }
   return (
  !isProductDetailsPage ? (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Add to cart"
      disabled={!isInStock || pending || added}
      className="size-10 shrink-0 rounded-full bg-[#16A34A] text-white hover:bg-[#15803D]"
      onClick={add}
    >
      {pending ? <LoaderCircle className="size-5 animate-spin"/> : added ? <Check className="size-5"/> : <Plus className="size-5"/>}
    </Button>
  ) : (
    <Button
      type="button"
      disabled={!isInStock || pending || added}
      aria-label="Add to cart"
      className="h-12 bg-[#16A34A] text-sm font-semibold text-white hover:bg-[#15803D]"
      onClick={add}
    >
      {pending ? <LoaderCircle className="size-4 animate-spin"/> : added ? <Check className="size-4"/> : <ShoppingCart className="size-4" />}
      {pending ? "Adding…" : added ? "Added" : "Add to Cart"}
    </Button>))}
