"use client"
import { createContext, ReactNode, useContext, useState } from "react"

const CartContext=createContext({numOfCartItems:0,updateNumOfCartItems:(count:number)=>{}})
interface CartProviderProps{
    children:ReactNode
} 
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