"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import { toast } from "@/components/ui/toast";
import {
  addToCart,
  clearCart as clearCartAction,
  getCartUser,
  removeFromCart,
  updateProductQuantity,
} from "@/features/cart/actions/cart.action";
import {
  addWishlistProduct,
  getWishlist,
  removeWishlistProduct,
} from "@/features/wishlist/actions/wishlist.actions";

type CartContextValue = {
  cartId: string;
  numOfCartItems: number;
  cartItemsIDs: string[];
  wishlistIds: string[];
  addProductToCart: (id: string) => Promise<boolean>;
  removeProductFromCart: (id: string) => Promise<boolean>;
  setProductQuantity: (id: string, count: number) => Promise<boolean>;
  clearCart: () => Promise<boolean>;
  refreshCart: () => Promise<void>;
  toggleWishlist: (id: string) => Promise<boolean>;
};

const CartContext = createContext<CartContextValue | null>(null);

export default function CartProvider({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const [cartId, setCartId] = useState("");
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [cartItemsIDs, setCartItemsIDs] = useState<string[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  const updateCartState = useCallback((cart: Awaited<ReturnType<typeof getCartUser>>) => {
    if (!cart) return;

    setCartId(cart.cartId);
    setNumOfCartItems(cart.numOfCartItems);
    setCartItemsIDs(cart.data.products.map((item) => item.product._id));
  }, []);

  const refreshCart = useCallback(async (): Promise<void> => {
    try {
      updateCartState(await getCartUser());
    } catch (error) {
      toast.add({
        title: "Cart refresh failed",
        description: error instanceof Error ? error.message : "Unable to refresh cart.",
        type: "error",
      });
    }
  }, [updateCartState]);

  useEffect(() => {
    if (status !== "authenticated") {
      return;
    }

    getCartUser()
      .then(updateCartState)
      .catch((error: unknown) => {
        toast.add({
          title: "Cart error",
          description: error instanceof Error ? error.message : "Unable to load cart.",
          type: "error",
        });
      });

    getWishlist()
      .then((wishlist) => setWishlistIds(wishlist.data.map((product) => product._id)))
      .catch((error: unknown) => {
        toast.add({
          title: "Wishlist error",
          description: error instanceof Error ? error.message : "Unable to load wishlist.",
          type: "error",
        });
      });
  }, [status, updateCartState]);

  useEffect(() => {
    if (status !== "authenticated") return;

    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void refreshCart();
    };
    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [status, refreshCart]);
function requireAuthentication(action: "cart" | "wishlist") {
  if (status === "authenticated") return true;

  if (status === "unauthenticated") {
    toast.add({
      title: "Login required",
      description:
        action === "cart"
          ? "Please sign in before adding products to your cart."
          : "Please sign in before managing your wishlist.",
      type: "warning",
    });
  }

  return false;
}
  async function addProductToCart(productId: string): Promise<boolean> {
      if (!requireAuthentication("cart")) return false;
    try {
      const cart = await addToCart(productId);
      updateCartState(cart);
      toast.add({ title: "Added to cart", description: cart.message, type: "success" });
      return true;
    } catch (error) {
      toast.add({
        title: "Could not add to cart",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
      return false;
    }
  }

  async function removeProductFromCart(productId: string): Promise<boolean> {
    try {
      const cart = await removeFromCart(productId);
      updateCartState(cart);
      toast.add({ title: "Removed from cart", type: "success" });
      return true;
    } catch (error) {
      toast.add({
        title: "Could not remove product",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
      return false;
    }
  }

  async function setProductQuantity(productId: string, count: number): Promise<boolean> {
    if (count <= 0) return removeProductFromCart(productId);

    try {
      const cart = await updateProductQuantity(productId, count);
      updateCartState(cart);
      return true;
    } catch (error) {
      toast.add({
        title: "Could not update quantity",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
      return false;
    }
  }

  async function clearCart(): Promise<boolean> {
    try {
      const cart = await clearCartAction();
      updateCartState(cart);
      toast.add({ title: "Cart cleared", type: "success" });
      return true;
    } catch (error) {
      toast.add({
        title: "Could not clear cart",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
      return false;
    }
  }

  async function toggleWishlist(productId: string): Promise<boolean> {
      if (!requireAuthentication("wishlist")) return false;
    try {
      const isSaved = wishlistIds.includes(productId);
      const result = isSaved
        ? await removeWishlistProduct(productId)
        : await addWishlistProduct(productId);

      setWishlistIds(result.data);
      toast.add({ title: result.message, type: "success" });
      return true;
    } catch (error) {
      toast.add({
        title: "Wishlist update failed",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
      return false;
    }
  }

  const isAuthenticated = status === "authenticated";
  const value: CartContextValue = {
    cartId: isAuthenticated ? cartId : "",
    numOfCartItems: isAuthenticated ? numOfCartItems : 0,
    cartItemsIDs: isAuthenticated ? cartItemsIDs : [],
    wishlistIds: isAuthenticated ? wishlistIds : [],
    addProductToCart,
    removeProductFromCart,
    setProductQuantity,
    clearCart,
    refreshCart,
    toggleWishlist,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}
