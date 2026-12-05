"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Star, UsersRound } from "lucide-react";
import { FaFacebookF, FaGoogle } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { signin } from "@/features/auth/actions/auth.actions";
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas/auth.schemas";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";
import {signIn} from "next-auth/react"
import { toast } from "@/components/ui/toast";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "", keepSignedIn: false } });

  async function onSubmit(values: LoginFormValues) {
  

     const response = await signIn("credentials", {
        ...values,redirect: false
      })
      console.log("login form",response);
      
      // const result = await signin(values);
      // if (!result?.success) {
      //   for (const [name, message] of Object.entries(result?.fieldErrors ?? {})) {
      //     if (name === "email" || name === "password") form.setError(name, { message });
      //   }
      //   showFormResultToast(result, { success: "Login successful", error: "Login failed", successFallback: "Welcome back.", errorFallback: "Unable to sign in. Please try again." });
      //   return;
      // }
      if (response?.ok) {
        toast.add({
          type: "success",
          title: "Login successful Welcome back",
        }) 
        router.push("/")
        // showFormResultToast(response, { success: "Login successful", error: "Login failed", successFallback: "Welcome back.", errorFallback: "Unable to sign in. Please try again." });
        
      }
      else {
        toast.add({
          type: "error",
          title: "Login failed",
        }) 
        // showFormResultToast(response, { success: "Login successful", error: "Login failed", successFallback: "Welcome back.", errorFallback: "Unable to sign in. Please try again." });
      }
      // router.push("/");
      // router.refresh();
 
      // showFormResultToast({ success: false, message: "failed to login" ? error.message : undefined }, { success: "Login successful", error: "Login failed", successFallback: "Welcome back.", errorFallback: "Unable to sign in. Please try again." });
    
  }

  return (
    <div className="text-center">
      <div aria-label="FreshCart" className="text-3xl font-bold"><span className="text-green-600">Fresh</span><span className="text-gray-900">Cart</span></div>
      <h1 className="mt-4 text-2xl font-bold text-gray-800">Welcome Back!</h1>
      <p className="mt-2 text-sm text-gray-600 sm:text-base">Sign in to continue your fresh shopping experience</p>
      <div className="mt-7 grid gap-3">
        <Button type="button" variant="outline" onClick={() => signIn("google", { callbackUrl: "/" })} className="h-12 w-full gap-3 border-gray-200 text-gray-700"><FaGoogle className="size-4 text-red-500" aria-hidden="true"/>Continue with Google</Button>
        <Button type="button" variant="outline"   onClick={() => signIn("facebook", { callbackUrl: "/" })} className="h-12 w-full gap-3 border-gray-200 text-gray-700"><FaFacebookF className="size-4 text-blue-600" aria-hidden="true"/>Continue with Facebook</Button>
      </div>
      <div className="my-6 flex items-center gap-3 text-xs font-medium text-gray-500"><Separator className="flex-1"/><span>OR CONTINUE WITH EMAIL</span><Separator className="flex-1"/></div>
      <form onSubmit={form.handleSubmit(onSubmit, (errors) => showValidationToast(errors, "Login failed"))} noValidate className="text-left">
        <FieldGroup className="gap-5">
          <Controller name="email" control={form.control} render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="gap-2"><FieldLabel htmlFor={field.name} className="text-xs text-gray-700">Email Address</FieldLabel><span className="relative"><Mail className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-gray-400" aria-hidden="true"/><Input {...field} id={field.name} type="email" autoComplete="email" placeholder="Enter your email" className="h-13 pl-11" aria-invalid={fieldState.invalid}/></span><FieldError errors={[fieldState.error]}/></Field>
          )}/>
          <Controller name="password" control={form.control} render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="gap-2"><div className="flex items-center justify-between gap-3"><FieldLabel htmlFor={field.name} className="text-xs text-gray-700">Password</FieldLabel><Link href="/forgot-password" className="text-sm text-green-600 hover:text-green-700">Forgot Password?</Link></div><span className="relative"><LockKeyhole className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-gray-400" aria-hidden="true"/><Input {...field} id={field.name} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" className="h-13 pl-11 pr-11" aria-invalid={fieldState.invalid}/><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-3 flex items-center text-gray-400">{showPassword ? <EyeOff className="size-4"/> : <Eye className="size-4"/>}</button></span><FieldError errors={[fieldState.error]}/></Field>
          )}/>
          <Controller name="keepSignedIn" control={form.control} render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} orientation="horizontal" className="items-center gap-2"><Checkbox id={field.name} checked={field.value} onCheckedChange={field.onChange} onBlur={field.onBlur} name={field.name} ref={field.ref} aria-invalid={fieldState.invalid}/><FieldContent><FieldLabel htmlFor={field.name} className="text-xs font-normal text-gray-700">Keep me signed in</FieldLabel><FieldError errors={[fieldState.error]}/></FieldContent></Field>
          )}/>
        </FieldGroup>
        {form.formState.errors.root?.server?.message && <p role="alert" className="mt-4 text-sm text-red-600">{form.formState.errors.root.server.message}</p>}
        <Button type="submit" disabled={form.formState.isSubmitting} className="mt-6 h-13 w-full bg-green-600 text-base hover:bg-green-700">{form.formState.isSubmitting ? "Signing In…" : "Sign In"}</Button>
      </form>
      <div className="mt-7 border-t border-gray-100 pt-6"><p className="text-sm text-gray-600">New to FreshCart? <Link href="/signup" className="font-medium text-green-600 hover:text-green-700">Create an account</Link></p><div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-gray-500"><span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-3.5"/>SSL Secured</span><span className="inline-flex items-center gap-1.5"><UsersRound className="size-3.5"/>50K+ Users</span><span className="inline-flex items-center gap-1.5"><Star className="size-3.5 fill-current"/>4.9 Rating</span></div></div>
    </div>
  );
}
