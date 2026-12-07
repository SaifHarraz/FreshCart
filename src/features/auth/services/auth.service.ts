import type { SignupFormValues } from "../types/auth.types";

const API_BASE_URL = "https://ecommerce.routemisr.com/api/v1";

export async function signup(values: SignupFormValues) {
  const { phone, ...rest } = values;

  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...rest,
      phone: phone.startsWith("+20") ? `0${phone.slice(3)}` : phone,
    }),
  });

  const data = await response.json();

  if (!response.ok || data.statusMsg === "fail") {
    return {
      success: false,
      message: data.message || "Unable to create your account. Please try again.",
    };
  }

  return {
    success: true,
    message: data.message || "Your account was created. You can now sign in.",
  };
}

export async function signin(email: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Unable to sign in. Please try again.");
  }

  return data;
}

export async function requestPasswordReset(email: string) {
  const response = await fetch(`${API_BASE_URL}/auth/forgotPasswords`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
    cache: "no-store",
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to send a reset code. Please try again.");
  }

  return data;
}

export async function verifyPasswordResetCode(resetCode: string) {
  const response = await fetch(`${API_BASE_URL}/auth/verifyResetCode`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resetCode }),
    cache: "no-store",
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to verify the code. Please try again.");
  }

  return data;
}

export async function resetPasswordRequest(email: string, newPassword: string) {
  const response = await fetch(`${API_BASE_URL}/auth/resetPassword`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, newPassword }),
    cache: "no-store",
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to reset your password. Please try again.");
  }

  return data;
}
