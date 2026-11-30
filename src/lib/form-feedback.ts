import { toast } from "@/components/ui/toast";

type FormResult = { success?: unknown; message?: unknown; statusMsg?: unknown };

type ToastTitles = {
  success: string;
  error: string;
  successFallback: string;
  errorFallback: string;
};

const genericMessages = new Set(["success", "fail", "failed", "error"]);

function usefulMessage(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return undefined;
  return genericMessages.has(value.trim().toLowerCase()) ? undefined : value;
}

export function showFormResultToast(result: unknown, titles: ToastTitles) {
  const formResult = result && typeof result === "object" ? result as FormResult : undefined;
  const success = formResult?.success === true;
  const description = usefulMessage(formResult?.message)
    ?? usefulMessage(formResult?.statusMsg)
    ?? (success ? titles.successFallback : titles.errorFallback);

  toast.add({
    title: success ? titles.success : titles.error,
    description,
    type: success ? "success" : "error",
  });

  return success;
}

export function showValidationToast(errors: unknown, title: string) {
  const formErrors = errors && typeof errors === "object"
    ? Object.values(errors as Record<string, unknown>)
    : [];
  const firstMessage = formErrors.find(
    (error): error is { message: string } =>
      !!error && typeof error === "object" && "message" in error &&
      typeof (error as { message?: unknown }).message === "string",
  )?.message;

  toast.add({
    title,
    description: firstMessage || "Please check the highlighted fields and try again.",
    type: "error",
  });
}
