import type { ChangePasswordFormValues, ProfileFormValues } from "@/features/profile/types/profile.types";

const API_BASE_URL = "https://ecommerce.routemisr.com/api/v1";

export async function updateProfile(token: string, values: ProfileFormValues) {
  const response = await fetch(`${API_BASE_URL}/users/updateMe/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify(values),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || data.message !== "success") {
    throw new Error(data.message || "Unable to update your profile. Please try again.");
  }
  return data;
}

export async function changePassword(token: string, values: ChangePasswordFormValues) {
  const response = await fetch(`${API_BASE_URL}/users/changeMyPassword`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify(values),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || data.message !== "success" || typeof data.token !== "string") {
    throw new Error(data.message || "Unable to update your password. Please try again.");
  }
  return data;
}
