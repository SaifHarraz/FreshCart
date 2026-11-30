import { apiRequest, getApiMessage } from "@/lib/api/api-client";
import type { SignupFormValues } from "../schemas/auth.schemas";

export async function signup(values: SignupFormValues) {
  const { name, email, password, rePassword, phone } = values;
  const apiPhone = phone.startsWith("+20") ? `0${phone.slice(3)}` : phone;
  const payload = await apiRequest("/auth/signup", {
    method: "POST",
    body: { name, email, password, rePassword, phone: apiPhone },
  });

  return {
    message: getApiMessage(payload, "Your account was created. You can now sign in."),
  };
}

export async function signin(email: string, password: string) {
  return apiRequest("/auth/signin", {
    method: "POST",
    body: { email, password },
  });
}
