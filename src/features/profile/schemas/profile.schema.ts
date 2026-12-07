import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  email: z.email("Please enter a valid email address."),
  phone: z.string().trim().min(1, "Phone number is required."),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required."),
    password: z.string().min(6, "Password must be at least 6 characters."),
    rePassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((values) => values.password === values.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match.",
  });

