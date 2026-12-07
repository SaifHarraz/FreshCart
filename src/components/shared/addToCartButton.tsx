"use client"
import { addToCart } from "@/features/cart/actions/cart.action";
import { Button } from "../ui/button";
import { Heart, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "../ui/toast";


interface AddToCartButtonProps {
  productId: string;
}

export default function AddToCartButton({productId}:AddToCartButtonProps) {
    const {numOfCartItems,updateNumOfCartItems}=useCart() 
async function  addProductToCart(productId:string) {
  const data =await  addToCart(productId)
    if (data.status === "success") {
        const {numOfCartItems:NewNumOfCartItems}=data
     console.log("old number of cart items ",numOfCartItems);
     updateNumOfCartItems(NewNumOfCartItems)
     console.log("new number of cart items",NewNumOfCartItems);
        toast.add({
      title: "Added to cart",
      description: data.message,
      type: "success",
    });
    }
     
     
}
  return (
    <Button
  type="button"
  variant="ghost"
  size="icon"
  aria-label="Add to cart"
  className="size-10 shrink-0 rounded-full bg-[#16A34A] text-white hover:bg-[#15803D]"
  onClick={() => addProductToCart(productId)}
>
  <Plus className="size-5" />
</Button>
  );
}
