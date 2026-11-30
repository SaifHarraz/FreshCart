"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole, Save, ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { changePassword, updateProfile } from "@/features/account/actions/account.actions";
import { changePasswordSchema, profileSchema, type ChangePasswordFormValues, type ProfileFormValues } from "@/features/account/schemas/account.schemas";
import AccountPageHero from "../AccountPageHero/AccountPageHero";
import AccountNavigation from "../AccountNavigation/AccountNavigation";
import type { ProfileSettingsPageProps } from "../../types/account.types";

export default function ProfileSettingsPageView({ profile }: ProfileSettingsPageProps) {
  const [showPasswords, setShowPasswords] = useState(false);
  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: profile.name ?? "", email: profile.email ?? "", phone: profile.phone ?? "" },
  });
  const passwordForm = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", password: "", rePassword: "" },
  });

  async function submitProfile(values: ProfileFormValues) {
    profileForm.clearErrors("root.server");
    try {
      const result = await updateProfile(values);
      if (!result?.success) {
        for (const [name, message] of Object.entries(result?.fieldErrors ?? {})) {
          if (name === "name" || name === "email" || name === "phone") profileForm.setError(name, { message });
        }
      }
      profileForm.setError("root.server", { message: result?.message ?? "Unable to update your profile. Please try again." });
      showFormResultToast(result, { success: "Profile updated", error: "Profile update failed", successFallback: "Your profile was updated.", errorFallback: "Unable to update your profile. Please try again." });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to update your profile. Please try again.";
      profileForm.setError("root.server", { message });
      showFormResultToast({ success: false, message }, { success: "Profile updated", error: "Profile update failed", successFallback: "Your profile was updated.", errorFallback: "Unable to update your profile. Please try again." });
    }
  }

  async function submitPassword(values: ChangePasswordFormValues) {
    passwordForm.clearErrors("root.server");
    try {
      const result = await changePassword(values);
      if (!result?.success) {
        for (const [name, message] of Object.entries(result?.fieldErrors ?? {})) {
          if (["currentPassword", "password", "rePassword"].includes(name)) passwordForm.setError(name as keyof ChangePasswordFormValues, { message });
        }
        passwordForm.setError("root.server", { message: result?.message ?? "Unable to update your password. Please try again." });
        showFormResultToast(result, { success: "Password changed", error: "Password change failed", successFallback: "Your password was updated.", errorFallback: "Unable to update your password. Please try again." });
        return;
      }
      passwordForm.reset();
      passwordForm.setError("root.server", { message: result.message });
      showFormResultToast(result, { success: "Password changed", error: "Password change failed", successFallback: "Your password was updated.", errorFallback: "Unable to update your password. Please try again." });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to update your password. Please try again.";
      passwordForm.setError("root.server", { message });
      showFormResultToast({ success: false, message }, { success: "Password changed", error: "Password change failed", successFallback: "Your password was updated.", errorFallback: "Unable to update your password. Please try again." });
    }
  }

  return <><AccountPageHero title="My Account" description="Manage your addresses and account settings" icon={UserRound}/><div className="mx-auto grid w-full max-w-screen-2xl gap-6 bg-gray-50/70 px-4 py-8 md:grid-cols-[288px_minmax(0,1fr)] md:gap-8"><AccountNavigation active="settings"/><section className="min-w-0"><h2 className="text-xl font-bold text-gray-900">Account Settings</h2><p className="mt-1 text-sm text-gray-500">Update your profile information and change your password</p>
    <section className="mt-6 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"><form onSubmit={profileForm.handleSubmit(submitProfile, (errors) => showValidationToast(errors, "Profile update failed"))} noValidate><div className="p-5 sm:p-8"><div className="mb-6 flex items-center gap-4"><span className="flex size-14 items-center justify-center rounded-xl bg-green-100 text-green-600"><UserRound className="size-6"/></span><div><h3 className="font-semibold text-gray-900">Profile Information</h3><p className="text-sm text-gray-500">Update your personal details</p></div></div><FieldGroup className="gap-4">
      <Controller name="name" control={profileForm.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={`profile-${field.name}`} className="text-sm text-gray-700">Full Name</FieldLabel><Input {...field} id={`profile-${field.name}`} autoComplete="name" placeholder="Enter your name" className="h-12" aria-invalid={fieldState.invalid}/><FieldError errors={[fieldState.error]}/></Field>}/>
      <Controller name="email" control={profileForm.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={`profile-${field.name}`} className="text-sm text-gray-700">Email Address</FieldLabel><Input {...field} id={`profile-${field.name}`} type="email" autoComplete="email" placeholder="Enter your email" className="h-12" aria-invalid={fieldState.invalid}/><FieldError errors={[fieldState.error]}/></Field>}/>
      <Controller name="phone" control={profileForm.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={`profile-${field.name}`} className="text-sm text-gray-700">Phone Number</FieldLabel><Input {...field} id={`profile-${field.name}`} type="tel" autoComplete="tel" placeholder="01xxxxxxxxx" className="h-12" aria-invalid={fieldState.invalid}/><FieldError errors={[fieldState.error]}/></Field>}/>
    </FieldGroup>{profileForm.formState.errors.root?.server?.message && <p role="status" className={`mt-3 text-sm ${profileForm.formState.errors.root.server.message.includes("successfully") ? "text-green-700" : "text-red-600"}`}>{profileForm.formState.errors.root.server.message}</p>}<Button type="submit" disabled={profileForm.formState.isSubmitting} className="mt-7 h-11 bg-green-600"><Save className="size-4"/>{profileForm.formState.isSubmitting ? "Saving…" : "Save Changes"}</Button></div></form><div className="border-t border-gray-100 bg-gray-50/70 p-5 sm:p-8"><h3 className="font-semibold text-gray-900">Account Information</h3><dl className="mt-4 space-y-3 text-sm"><div className="flex justify-between text-gray-500"><dt>User ID</dt><dd>{profile.userId ?? "—"}</dd></div><div className="flex justify-between text-gray-500"><dt>Role</dt><dd><Badge variant="secondary" className="bg-green-100 text-green-700">{profile.role ?? "User"}</Badge></dd></div></dl></div></section>
    <section className="mt-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"><form onSubmit={passwordForm.handleSubmit(submitPassword, (errors) => showValidationToast(errors, "Password change failed"))} noValidate><div className="mb-6 flex items-center gap-4"><span className="flex size-14 items-center justify-center rounded-xl bg-amber-100 text-amber-600"><LockKeyhole className="size-6"/></span><div><h3 className="font-semibold text-gray-900">Change Password</h3><p className="text-sm text-gray-500">Update your account password</p></div></div><FieldGroup className="gap-4">
      {([{ name: "currentPassword", label: "Current Password", placeholder: "Enter your current password", autoComplete: "current-password" }, { name: "password", label: "New Password", placeholder: "Enter your new password", autoComplete: "new-password" }, { name: "rePassword", label: "Confirm New Password", placeholder: "Confirm your new password", autoComplete: "new-password" }] as const).map(({ name, label, placeholder, autoComplete }) => <Controller key={name} name={name} control={passwordForm.control} render={({ field, fieldState }) => <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={field.name} className="text-sm text-gray-700">{label}</FieldLabel><span className="relative"><Input {...field} id={field.name} type={showPasswords ? "text" : "password"} autoComplete={autoComplete} placeholder={placeholder} className="h-12 pr-11" aria-invalid={fieldState.invalid}/><button type="button" aria-label={showPasswords ? "Hide passwords" : `Show ${label.toLowerCase()}`} onClick={() => setShowPasswords(!showPasswords)} className="absolute inset-y-0 right-3 flex items-center text-gray-400">{showPasswords ? <EyeOff className="size-4"/> : <Eye className="size-4"/>}</button></span>{name === "password" && <p className="text-xs text-gray-500">Must be at least 6 characters</p>}<FieldError errors={[fieldState.error]}/></Field>}/>)}
    </FieldGroup>{passwordForm.formState.errors.root?.server?.message && <p role="status" className={`mt-3 text-sm ${passwordForm.formState.errors.root.server.message.includes("successfully") ? "text-green-700" : "text-red-600"}`}>{passwordForm.formState.errors.root.server.message}</p>}<Button type="submit" disabled={passwordForm.formState.isSubmitting} className="mt-7 h-11 bg-amber-600 hover:bg-amber-700"><ShieldCheck className="size-4"/>{passwordForm.formState.isSubmitting ? "Updating…" : "Change Password"}</Button></form></section>
  </section></div></>;
}
