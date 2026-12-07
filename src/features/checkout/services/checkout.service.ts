const API_BASE_URL = "https://ecommerce.routemisr.com/api/v2";

export async function createCashOrder(
  token: string,
  cartId: string,
  shippingAddress: { city: string; details: string; phone: string; postalCode?: string },
) {
  const response = await fetch(`${API_BASE_URL}/orders/${encodeURIComponent(cartId)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({ shippingAddress }),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Unable to place your order. Please try again.");
  }
  return data;
}
