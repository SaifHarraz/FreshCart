"use client";

import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserRoundPlus } from "lucide-react";
import { FaFacebookF, FaGoogle } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ApiRequestError } from "@/lib/api/api-client";
import { signup } from "@/features/auth/services/auth.service";
import {
  signupSchema,
  type SignupFormValues,
} from "@/features/auth/schemas/auth.schemas";
import { useRouter } from "next/navigation";
import { showFormResultToast, showValidationToast } from "@/lib/form-feedback";
import { signIn } from "next-auth/react";

const fields = [
  {
    name: "name",
    label: "Name",
    type: "text",
    placeholder: "Ali",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "ali@example.com",
    autoComplete: "email",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "create a strong password",
    autoComplete: "new-password",
  },
  {
    name: "rePassword",
    label: "Confirm Password",
    type: "password",
    placeholder: "confirm your password",
    autoComplete: "new-password",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "01012345678 or +201012345678",
    autoComplete: "tel",
  },
] as const;

export default function SignupForm() {
  const router = useRouter();
  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      acceptTerms: false,
    },
    mode: "onChange",
  });

  async function onSubmit(values: SignupFormValues) {
    try {
      const result = await signup(values);
      form.reset();
      showFormResultToast(
        { success: true, message: result.message },
        {
          success: "Account created",
          error: "Signup failed",
          successFallback: "You can now sign in.",
          errorFallback: "Unable to create your account. Please try again.",
        },
      );
      router.push("/login");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to create your account. Please try again.";
      if (error instanceof ApiRequestError) {
        for (const [name, fieldMessage] of Object.entries(error.fieldErrors)) {
          if (
            [
              "name",
              "email",
              "password",
              "rePassword",
              "phone",
              "acceptTerms",
            ].includes(name)
          ) {
            form.setError(name as keyof SignupFormValues, {
              message: fieldMessage,
            });
          }
        }
      }
      showFormResultToast(
        { success: false, message },
        {
          success: "Account created",
          error: "Signup failed",
          successFallback: "You can now sign in.",
          errorFallback: "Unable to create your account. Please try again.",
        },
      );
    }
  }

  return (
    <div className="text-center">
      <h1 className="text-2xl font-semibold text-gray-700 sm:text-3xl">
        Create Your Account
      </h1>
      <p className="mt-2 text-sm text-gray-600">
        Start your fresh journey with us today
      </p>
      <div className="mt-7 grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-11 gap-2 border-gray-200 text-gray-800"
           onClick={() => signIn("google", { callbackUrl: "/" })}
        >
          <FaGoogle className="size-4 text-red-500" aria-hidden="true" />
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-11 gap-2 border-gray-200 text-gray-800"
           onClick={() => signIn("facebook", { callbackUrl: "/" })}
        >
          <FaFacebookF className="size-4 text-blue-600" aria-hidden="true" />
          Facebook
        </Button>
      </div>
      <div className="my-6 flex items-center gap-3 text-sm text-gray-600">
        <Separator className="flex-1" />
        <span>or</span>
        <Separator className="flex-1" />
      </div>
      <form
        onSubmit={form.handleSubmit(onSubmit, (errors) =>
          showValidationToast(errors, "Signup failed"),
        )}
        noValidate
        className="text-left"
      >
        <FieldGroup className="gap-5">
          {fields.map(({ name, label, type, placeholder, autoComplete }) => (
            <Controller
              key={name}
              name={name}
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-2">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-normal text-gray-700"
                  >
                    {label}
                    <span aria-hidden="true">*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type={type}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    className="h-11 rounded-md border-gray-300 px-3 text-sm"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          ))}
          <Controller
            name="acceptTerms"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                orientation="horizontal"
                className="items-start gap-3"
              >
                <Checkbox
                  id={field.name}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                  aria-invalid={fieldState.invalid}
                  className="mt-0.5"
                />
                <FieldContent>
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm leading-5 font-normal text-gray-700"
                  >
                    I agree to the{" "}
                    <Link href="#terms-of-service" className="text-green-600">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="#privacy-policy" className="text-green-600">
                      Privacy Policy
                    </Link>{" "}
                    <span aria-hidden="true">*</span>
                  </FieldLabel>
                  <FieldError errors={[fieldState.error]} />
                </FieldContent>
              </Field>
            )}
          />
        </FieldGroup>
        <Button
          type="submit"
          disabled={!form.formState.isValid || form.formState.isSubmitting}
          className="mt-6 h-10 w-full bg-green-600 text-sm hover:bg-green-700"
        >
          <UserRoundPlus className="size-4" />
          {form.formState.isSubmitting
            ? "Creating Account…"
            : "Create My Account"}
        </Button>
      </form>
      <div className="mt-4 border-t border-gray-100 pt-8">
        <p className="text-sm text-gray-700">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-green-600 hover:text-green-700"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
