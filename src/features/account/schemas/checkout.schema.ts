import { z } from "zod";

export const checkoutSchema = z.object({
  city: z.string().trim().min(1, "City is required."),
  details: z.string().trim().min(1, "Street address is required."),
  phone: z.string().trim().min(1, "Phone number is required."),
  postalCode: z.string().optional(),
  paymentMethod: z.enum(["cash", "online"]),
});

export const cashOrderSchema = checkoutSchema.omit({ paymentMethod: true });
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
