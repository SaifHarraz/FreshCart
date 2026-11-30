"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { requestPasswordReset } from "@/features/auth/actions/auth.actions";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "@/features/auth/schemas/auth.schemas";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";
import { RecoveryProgress } from "../RecoveryLayout/RecoveryLayout";
import type { ForgotPasswordFormProps } from "../../types/recovery-page.types";

export default function ForgotPasswordForm({ email = "" }: ForgotPasswordFormProps) {
  const router = useRouter();
  const form = useForm<ForgotPasswordFormValues>({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email } });

  async function onSubmit(values: ForgotPasswordFormValues) {
    form.clearErrors("root.server");
    try {
      const result = await requestPasswordReset(values);
      if (!result?.success) {
        if (result?.fieldErrors?.email) form.setError("email", { message: result.fieldErrors.email });
        form.setError("root.server", { message: result?.message ?? "Unable to send a reset code. Please try again." });
        showFormResultToast(result, { success: "Reset code sent", error: "Password reset request failed", successFallback: "Check your email for the reset code.", errorFallback: "Unable to send a reset code. Please try again." });
        return;
      }
      showFormResultToast(result, { success: "Reset code sent", error: "Password reset request failed", successFallback: "Check your email for the reset code.", errorFallback: "Unable to send a reset code. Please try again." });
      router.push(`/verify-code?email=${encodeURIComponent(values.email)}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to send a reset code. Please try again.";
      form.setError("root.server", { message });
      showFormResultToast({ success: false, message }, { success: "Reset code sent", error: "Password reset request failed", successFallback: "Check your email for the reset code.", errorFallback: "Unable to send a reset code. Please try again." });
    }
  }

  return <><h2 className="mt-4 text-2xl font-bold text-gray-800">Forgot Password?</h2><p className="mt-2 text-sm text-gray-600 sm:text-base">No worries, we&apos;ll send you a reset code</p><RecoveryProgress step={1}/>
    <form onSubmit={form.handleSubmit(onSubmit, (errors) => showValidationToast(errors, "Password reset request failed"))} noValidate className="mt-7 text-left">
      <FieldGroup><Controller name="email" control={form.control} render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={field.name} className="text-sm font-medium text-gray-700">Email Address</FieldLabel><span className="relative"><Mail className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-gray-400"/><Input {...field} id={field.name} type="email" autoComplete="email" placeholder="Enter your email address" className="h-13 pl-11" aria-invalid={fieldState.invalid}/></span><FieldError errors={[fieldState.error]}/></Field>
      )}/></FieldGroup>
      {form.formState.errors.root?.server?.message && <p role="alert" className="mt-3 text-sm text-red-600">{form.formState.errors.root.server.message}</p>}
      <Button type="submit" disabled={form.formState.isSubmitting} className="mt-5 h-13 w-full bg-green-600 text-base">{form.formState.isSubmitting ? "Sending…" : "Send Reset Code"}</Button>
      <Link href="/login" className="mt-5 flex items-center justify-center gap-2 text-sm text-green-700"><ArrowLeft className="size-4"/>Back to Sign In</Link>
    </form><p className="mt-7 border-t border-gray-100 pt-5 text-sm text-gray-500">Remember your password? <Link href="/login" className="font-medium text-green-700">Sign In</Link></p>
  </>;
}
