"server action"
import { toast } from "@/components/ui/toast";
import { getApiToken } from "@/lib/server-utils/get-api-token";
export async function getCartUser() {

  const ApiToken = await getApiToken();
  if (!ApiToken) {
    return {
      data: {
        products: [],
        totalCartPrice: 0,
      },
      numOfCartItems: 0,
    };
  }
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v2/cart",
    {
      headers: {
        token: ApiToken as string,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `${response.status} ${response.statusText}: Error occurred while fetching cart details`
    );
  }

  return await response.json();
}

export async function addToCart(productId: string) {
  const apiToken = await getApiToken();

  if (!apiToken) {
    toast.add({
      title: "Authentication required",
      description: "Please sign in to add products to your cart.",
      type: "error",
    });
    return;
  }

  try {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v2/cart",
      {
        method: "POST",
        body: JSON.stringify({ productId }),
        headers: {
          "Content-Type": "application/json",
          token: apiToken,
        },
      },
    );

    const data = await response.json();

    if (!response.ok || data.status !== "success") {
      throw new Error(data.message || "Failed to add product to cart");
    }

    

    return data;
  } catch (error) {
    toast.add({
      title: "Something went wrong",
      description:
        error instanceof Error ? error.message : "Please try again.",
      type: "error",
    });

    throw error;
  }
}