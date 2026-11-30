import { z } from "zod";

const email = z.email("Please enter a valid email address.");
const requiredPassword = z.string().min(1, "Password is required.");
const egyptianPhone = z
  .string()
  .trim()
  .regex(
    /^(?:01[0125]\d{8}|\+201[0125]\d{8})$/,
    "Enter a valid Egyptian mobile number, such as 01012345678 or +201012345678.",
  );

export const loginSchema = z.object({
  email,
  password: requiredPassword,
  keepSignedIn: z.boolean(),
});

export const signupSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required."),
    email,
    password: requiredPassword,
    rePassword: requiredPassword,
    phone: egyptianPhone,
    acceptTerms: z.boolean().refine((accepted) => accepted, {
      message: "Please accept the Terms of Service and Privacy Policy.",
    }),
  })
  .refine((values) => values.password === values.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match.",
  });

export const forgotPasswordSchema = z.object({ email });
export const verifyCodeSchema = z.object({
  resetCode: z.string().regex(/^\d{6}$/, "Enter the 6-digit code."),
});

export const resetPasswordSchema = z
  .object({
    email,
    newPassword: requiredPassword,
    rePassword: requiredPassword,
  })
  .refine((values) => values.newPassword === values.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match.",
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type VerifyCodeFormValues = z.infer<typeof verifyCodeSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export type AuthActionResult = {
  success: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
};
