import type { AddAddressFormValues, AddressesResponse } from "@/features/addresses/types/address.types";

const ADDRESSES_API_URL = "https://ecommerce.routemisr.com/api/v1/addresses";

export async function getAddresses(token: string): Promise<AddressesResponse> {
  const response = await fetch(ADDRESSES_API_URL, { headers: { token }, cache: "no-store" });
  const data: AddressesResponse = await response.json();
  if (!response.ok || data.status !== "success") throw new Error(data.message ?? "Unable to load addresses.");
  return data;
}

export async function addAddress(token: string, values: AddAddressFormValues) {
  const response = await fetch(ADDRESSES_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify(values),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Unable to save the address. Please try again.");
  }
  return data;
}

export async function updateAddress(token: string, addressId: string, values: AddAddressFormValues) {
  const response = await fetch(`${ADDRESSES_API_URL}/${encodeURIComponent(addressId)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify(values),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || data.status !== "success") throw new Error(data.message || "Unable to update the address.");
  return data;
}

export async function removeAddress(token: string, addressId: string) {
  const response = await fetch(`${ADDRESSES_API_URL}/${encodeURIComponent(addressId)}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json", token },
    cache: "no-store",
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || "Unable to remove the address. Please try again.");
  }
  return data;
}
