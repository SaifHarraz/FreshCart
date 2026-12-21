
import { Suspense } from "react";
import RecoveryLayout from "@/features/auth/components/RecoveryLayout/RecoveryLayout";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm/ResetPasswordForm";

type PageProps = {
  searchParams: Promise<{ email?: string }>;
};

async function ResetPasswordContent({ searchParams }: PageProps) {
  const { email = "" } = await searchParams;

  return (
    <RecoveryLayout step={3}>
      <ResetPasswordForm email={email} />
    </RecoveryLayout>
  );
}

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <RecoveryLayout step={3}>
          <p className="mt-4 text-sm text-gray-500">Loading...</p>
        </RecoveryLayout>
      }
    >
      <ResetPasswordContent searchParams={searchParams} />
    </Suspense>
  );
}
