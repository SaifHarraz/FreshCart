import type { ReactNode } from "react";

export type RecoveryLayoutProps = {
  step: 1 | 2 | 3;
  children: ReactNode;
};

export type RecoveryProgressProps = { step: 1 | 2 | 3 };
export type PasswordFieldProps = { id: string; label: string; placeholder: string };

export type ForgotPasswordFormProps = { email?: string };
export type VerifyCodeFormProps = { email: string };
export type ResetPasswordFormProps = { email: string };
