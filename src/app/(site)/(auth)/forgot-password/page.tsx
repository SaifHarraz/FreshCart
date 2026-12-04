
import { Suspense } from "react";
import RecoveryLayout from "@/features/auth/components/RecoveryLayout/RecoveryLayout";
import ForgotPasswordForm from "@/features/auth/components/ForgotPasswordForm/ForgotPasswordForm";

type PageProps = {
  searchParams: Promise<{ email?: string }>;
};

async function ForgotPasswordContent({ searchParams }: PageProps) {
  const { email = "" } = await searchParams;

  return (
    <RecoveryLayout step={1}>
      <ForgotPasswordForm email={email} />
    </RecoveryLayout>
  );
}

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <RecoveryLayout step={1}>
          <p className="mt-4 text-sm text-gray-500">Loading...</p>
        </RecoveryLayout>
      }
    >
      <ForgotPasswordContent searchParams={searchParams} />
    </Suspense>
  );
}
