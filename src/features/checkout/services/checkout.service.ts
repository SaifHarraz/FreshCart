import type { CheckoutFormValues } from "../types/checkout.types";

const API_URL = "https://ecommerce.routemisr.com/api";

export async function placeOrder(token: string, cartId: string, values: CheckoutFormValues) {
  const isCash = values.paymentMethod === "cash";
  const shippingAddress = {
    city: values.city,
    details: values.details,
    phone: values.phone,
    postalCode: values.postalCode,
  };
  const baseUrl = process.env.NEXTAUTH_URL ;
  const url = isCash
    ? `${API_URL}/v2/orders/${cartId}`
    : `${API_URL}/v1/orders/checkout-session/${cartId}?url=${baseUrl}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({ shippingAddress }),
    cache: "no-store",
  });
  const data = await response.json();

  if (!response.ok || data.status !== "success") {
    throw new Error(data.message ?? "Unable to place your order.");
  }
  return data;
}
