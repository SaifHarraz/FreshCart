import type { z } from "zod";
import type { changePasswordSchema, profileSchema } from "../schemas/profile.schema";

export type ProfileFormValues = z.infer<typeof profileSchema>;
export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

export type AccountProfile = {
  name?: string;
  email?: string;
  phone?: string;
  userId?: string;
  role?: string;
};

export type ProfileSettingsPageProps = { profile: AccountProfile };
