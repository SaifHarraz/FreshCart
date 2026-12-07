import { getApiToken } from "@/lib/server-utils/get-api-token";
export async function getCartUser() {
  
  const  ApiToken = await getApiToken(); 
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
