"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { resetPassword } from "@/features/auth/actions/auth.actions";
import { resetPasswordSchema, type ResetPasswordFormValues } from "@/features/auth/schemas/auth.schemas";
import { RecoveryProgress } from "../RecoveryLayout/RecoveryLayout";
import type { ResetPasswordFormProps } from "../../types/recovery-page.types";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";

export default function ResetPasswordForm({ email = "" }: ResetPasswordFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const form = useForm<ResetPasswordFormValues>({ resolver: zodResolver(resetPasswordSchema), defaultValues: { email, newPassword: "", rePassword: "" } });

  async function onSubmit(values: ResetPasswordFormValues) {
    form.clearErrors("root.server");
    try {
      const result = await resetPassword(values);
      if (!result?.success) {
        if (result?.fieldErrors?.email) form.setError("email", { message: result.fieldErrors.email });
        if (result?.fieldErrors?.newPassword) form.setError("newPassword", { message: result.fieldErrors.newPassword });
        form.setError("root.server", { message: result?.message ?? "Unable to reset your password. Please try again." });
        showFormResultToast(result, { success: "Password reset", error: "Password reset failed", successFallback: "Your password has been updated. You can sign in.", errorFallback: "Unable to reset your password. Please try again." });
        return;
      }
      showFormResultToast(result, { success: "Password reset", error: "Password reset failed", successFallback: "Your password has been updated. You can sign in.", errorFallback: "Unable to reset your password. Please try again." });
      router.push("/login?passwordReset=1");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to reset your password. Please try again.";
      form.setError("root.server", { message });
      showFormResultToast({ success: false, message }, { success: "Password reset", error: "Password reset failed", successFallback: "Your password has been updated. You can sign in.", errorFallback: "Unable to reset your password. Please try again." });
    }
  }

  return <><h2 className="mt-4 text-2xl font-bold text-gray-800">Create New Password</h2><p className="mt-2 text-sm text-gray-600">Your new password must be different from previous passwords</p><RecoveryProgress step={3}/>
    <form onSubmit={form.handleSubmit(onSubmit, (errors) => showValidationToast(errors, "Password reset failed"))} noValidate className="mt-7 text-left">
      <FieldGroup className="gap-5">
        <Controller name="newPassword" control={form.control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={field.name} className="text-sm font-medium text-gray-700">New Password</FieldLabel><span className="relative"><LockKeyhole className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-gray-400"/><Input {...field} id={field.name} type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Enter new password" className="h-13 pl-11 pr-11" aria-invalid={fieldState.invalid}/><button type="button" aria-label={showPassword ? "Hide new password" : "Show new password"} onClick={() => setShowPassword(!showPassword)} className="absolute top-1/2 right-3.5 -translate-y-1/2 text-gray-400">{showPassword ? <EyeOff className="size-4"/> : <Eye className="size-4"/>}</button></span><FieldError errors={[fieldState.error]}/></Field>
        )}/>
        <Controller name="rePassword" control={form.control} render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={field.name} className="text-sm font-medium text-gray-700">Confirm Password</FieldLabel><span className="relative"><LockKeyhole className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-gray-400"/><Input {...field} id={field.name} type={showConfirmation ? "text" : "password"} autoComplete="new-password" placeholder="Confirm new password" className="h-13 pl-11 pr-11" aria-invalid={fieldState.invalid}/><button type="button" aria-label={showConfirmation ? "Hide confirmation" : "Show confirmation"} onClick={() => setShowConfirmation(!showConfirmation)} className="absolute top-1/2 right-3.5 -translate-y-1/2 text-gray-400">{showConfirmation ? <EyeOff className="size-4"/> : <Eye className="size-4"/>}</button></span><FieldError errors={[fieldState.error]}/></Field>
        )}/>
      </FieldGroup>
      {form.formState.errors.root?.server?.message && <p role="alert" className="mt-3 text-sm text-red-600">{form.formState.errors.root.server.message}</p>}
      <Button type="submit" disabled={form.formState.isSubmitting || !email} className="mt-5 h-13 w-full bg-green-600 text-base">{form.formState.isSubmitting ? "Updating…" : "Reset Password"}</Button>
      {!email && <p role="alert" className="mt-2 text-sm text-red-600">Restart password recovery to receive a valid reset link.</p>}
    </form>
  </>;
}
