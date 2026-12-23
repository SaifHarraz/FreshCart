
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

function showOperationError(title: string, error: unknown) {
  toast.add({
    title,
    description:
      error instanceof Error ? error.message : "Please try again.",
    type: "error",
  });
}

function showMutationError(
  error: { error: string; code?: "NO_API_TOKEN" },
  fallbackTitle: string,
) {
  const missingToken = error.code === "NO_API_TOKEN";

  toast.add({
    title: missingToken ? "No API token found" : fallbackTitle,
    description: missingToken
      ? "Please sign in with your store account to use this feature."
      : error.error,
    type: missingToken ? "warning" : "error",
  });
}

export default function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { status } = useSession();

  const [cartId, setCartId] = useState("");
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [cartItemsIDs, setCartItemsIDs] = useState<string[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  const updateCartState = useCallback(
    (cart: Awaited<ReturnType<typeof getCartUser>>) => {
      setCartId(cart?.cartId ?? "");
      setNumOfCartItems(cart?.numOfCartItems ?? 0);
      setCartItemsIDs(
        cart?.data.products.map((item) => item.product._id) ?? [],
      );
    },
    [],
  );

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

  // Load cart and wishlist.
  useEffect(() => {
    if (status !== "authenticated") return;

    getCartUser()
      .then(updateCartState)
      .catch((error: unknown) => {
        showOperationError("Cart error", error);
      });

    getWishlist()
      .then((wishlist) => {
        setWishlistIds(
          wishlist?.data.map((product) => product._id) ?? [],
        );
      })
      .catch((error: unknown) => {
        showOperationError("Wishlist error", error);
      });
  }, [status, updateCartState]);

  // Refresh cart when returning to the application.
  const refreshCart = useCallback(async (): Promise<void> => {
    try {
      const cart = await getCartUser();
      updateCartState(cart);
    } catch (error) {
      showOperationError("Cart refresh failed", error);
    }
  }, [updateCartState]);

  useEffect(() => {
    if (status !== "authenticated") return;

    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") {
        void refreshCart();
      }
    };

    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener(
        "visibilitychange",
        refreshWhenVisible,
      );
    };
  }, [status, refreshCart]);

  // Add product to cart.
  async function addProductToCart(
    productId: string,
  ): Promise<boolean> {
    if (!requireAuthentication("cart")) return false;

    try {
      const cart = await addToCart(productId);

      if ("error" in cart) {
        showMutationError(cart, "Could not add to cart");
        return false;
      }

      updateCartState(cart);

      toast.add({
        title: "Added to cart",
        description: cart.message,
        type: "success",
      });

      return true;
    } catch (error) {
      showOperationError("Could not add to cart", error);
      return false;
    }
  }

  // Remove product from cart.
  async function removeProductFromCart(
    productId: string,
  ): Promise<boolean> {
    try {
      const cart = await removeFromCart(productId);

      if ("error" in cart) {
        showMutationError(cart, "Could not remove product");
        return false;
      }

      updateCartState(cart);

      toast.add({
        title: "Removed from cart",
        type: "success",
      });

      return true;
    } catch (error) {
      showOperationError("Could not remove product", error);
      return false;
    }
  }

  // Update product quantity.
  async function setProductQuantity(
    productId: string,
    count: number,
  ): Promise<boolean> {
    try {
      const cart = await updateProductQuantity(productId, count);

      if ("error" in cart) {
        showMutationError(cart, "Could not update quantity");
        return false;
      }

      updateCartState(cart);
      return true;
    } catch (error) {
      showOperationError("Could not update quantity", error);
      return false;
    }
  }

  // Clear cart.
  async function clearCart(): Promise<boolean> {
    try {
      const cart = await clearCartAction();

      if ("error" in cart) {
        showMutationError(cart, "Could not clear cart");
        return false;
      }

      updateCartState(cart);

      toast.add({
        title: "Cart cleared",
        type: "success",
      });

      return true;
    } catch (error) {
      showOperationError("Could not clear cart", error);
      return false;
    }
  }

  // Toggle wishlist product.
  async function toggleWishlist(
    productId: string,
  ): Promise<boolean> {
    if (!requireAuthentication("wishlist")) return false;

    try {
      const isSaved = wishlistIds.includes(productId);

      const result = isSaved
        ? await removeWishlistProduct(productId)
        : await addWishlistProduct(productId);

      if ("error" in result) {
        showMutationError(result, "Wishlist update failed");
        return false;
      }

      setWishlistIds(result.data);

      toast.add({
        title: result.message,
        type: "success",
      });

      return true;
    } catch (error) {
      showOperationError("Wishlist update failed", error);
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

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);

  if (!value) {
    throw new Error("useCart must be used within CartProvider");
  }

  return value;
}
