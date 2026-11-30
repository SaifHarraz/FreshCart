"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { requestPasswordReset, verifyPasswordResetCode } from "@/features/auth/actions/auth.actions";
import { verifyCodeSchema, type VerifyCodeFormValues } from "@/features/auth/schemas/auth.schemas";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";
import { RecoveryProgress } from "../RecoveryLayout/RecoveryLayout";
import type { VerifyCodeFormProps } from "../../types/recovery-page.types";

export default function VerifyCodeForm({ email }: VerifyCodeFormProps) {
  const router = useRouter();
  const [resendMessage, setResendMessage] = useState("");
  const [resendError, setResendError] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const form = useForm<VerifyCodeFormValues>({ resolver: zodResolver(verifyCodeSchema), defaultValues: { resetCode: "" } });

  async function onSubmit(values: VerifyCodeFormValues) {
    form.clearErrors("root.server");
    try {
      const result = await verifyPasswordResetCode(values);
      if (!result?.success) {
        if (result?.fieldErrors?.resetCode) form.setError("resetCode", { message: result.fieldErrors.resetCode });
        form.setError("root.server", { message: result?.message ?? "Unable to verify the code. Please try again." });
        showFormResultToast(result, { success: "Code verified", error: "Code verification failed", successFallback: "Your reset code is verified.", errorFallback: "Unable to verify the code. Please try again." });
        return;
      }
      showFormResultToast(result, { success: "Code verified", error: "Code verification failed", successFallback: "Your reset code is verified.", errorFallback: "Unable to verify the code. Please try again." });
      router.push(`/reset-password?email=${encodeURIComponent(email)}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to verify the code. Please try again.";
      form.setError("root.server", { message });
      showFormResultToast({ success: false, message }, { success: "Code verified", error: "Code verification failed", successFallback: "Your reset code is verified.", errorFallback: "Unable to verify the code. Please try again." });
    }
  }

  async function resendCode() {
    setIsResending(true);
    setResendMessage("");
    try {
      const result = await requestPasswordReset({ email });
      setResendMessage(result.message);
      setResendError(!result.success);
      showFormResultToast(result, { success: "Code resent", error: "Could not resend code", successFallback: "Check your email for the reset code.", errorFallback: "Unable to resend the code. Please try again." });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to resend the code. Please try again.";
      setResendMessage(message);
      setResendError(true);
      showFormResultToast({ success: false, message }, { success: "Code resent", error: "Could not resend code", successFallback: "Check your email for the reset code.", errorFallback: "Unable to resend the code. Please try again." });
    } finally {
      setIsResending(false);
    }
  }

  return <><h2 className="mt-4 text-2xl font-bold text-gray-800">Check Your Email</h2><p className="mt-2 text-sm text-gray-600">Enter the 6-digit code sent to <span className="break-all">{email}</span></p><RecoveryProgress step={2}/>
    <form onSubmit={form.handleSubmit(onSubmit, (errors) => showValidationToast(errors, "Code verification failed"))} noValidate className="mt-7 text-left">
      <FieldGroup><Controller name="resetCode" control={form.control} render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={field.name} className="text-sm font-medium text-gray-700">Verification Code</FieldLabel><Input {...field} id={field.name} inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="• • • • • •" className="h-15 text-center text-lg tracking-[0.6em] placeholder:text-gray-400 placeholder:tracking-[0.6em]" aria-invalid={fieldState.invalid}/><ShieldCheck className="mt-1 size-4 text-gray-400"/><FieldError errors={[fieldState.error]}/></Field>
      )}/></FieldGroup>
      <p className="mt-2 text-center text-sm text-gray-500">Didn&apos;t receive the code? <button type="button" disabled={isResending || !email} onClick={() => void resendCode()} className="font-medium text-green-700 disabled:opacity-50">{isResending ? "Sending…" : "Resend Code"}</button></p>
      {resendMessage && <p role="status" className={`mt-2 text-sm ${resendError ? "text-red-600" : "text-green-700"}`}>{resendMessage}</p>}
      {form.formState.errors.root?.server?.message && <p role="alert" className="mt-3 text-sm text-red-600">{form.formState.errors.root.server.message}</p>}
      {!email && <p role="alert" className="mt-3 text-center text-sm text-red-600">Enter your email address first to verify a reset code.</p>}
      <Button type="submit" disabled={form.formState.isSubmitting || !email} className="mt-6 h-13 w-full bg-green-600 text-base">{form.formState.isSubmitting ? "Verifying…" : "Verify Code"}</Button>
      <Link href={`/forgot-password?email=${encodeURIComponent(email)}`} className="mt-5 flex items-center justify-center gap-2 text-sm text-gray-500"><ArrowLeft className="size-4"/>Change email address</Link>
    </form>
  </>;
}
