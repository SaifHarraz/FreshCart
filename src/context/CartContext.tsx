"use client"
import { createContext, ReactNode, useContext, useState } from "react"

interface CartContextType {
  numOfCartItems: number;
  updateNumOfCartItems: (count: number) => void;
}
interface CartProviderProps{
    children:ReactNode
} 

const CartContext = createContext<CartContextType | undefined>(undefined);
export default function CartProvider({children}:CartProviderProps) {
   const [numOfCartItems,setNumOfCartItems]=useState(0);
   function updateNumOfCartItems(count:number) {
     setNumOfCartItems(count)
   }

  return (
    <CartContext.Provider value={{numOfCartItems, updateNumOfCartItems}}> 
    {children}
    </CartContext.Provider> 

  )
}

export function useCart() {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error("useCart must be used within CartProvider component")
    }
     return  context 
}    