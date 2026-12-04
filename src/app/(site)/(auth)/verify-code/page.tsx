
import { Suspense } from "react";
import RecoveryLayout from "@/features/auth/components/RecoveryLayout/RecoveryLayout";
import VerifyCodeForm from "@/features/auth/components/VerifyCodeForm/VerifyCodeForm";

type PageProps = {
  searchParams: Promise<{ email?: string }>;
};

async function VerifyCodeContent({ searchParams }: PageProps) {
  const { email = "" } = await searchParams;

  return (
    <RecoveryLayout step={2}>
      <VerifyCodeForm email={email} />
    </RecoveryLayout>
  );
}

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense
      fallback={
        <RecoveryLayout step={2}>
          <p className="mt-4 text-sm text-gray-500">Loading...</p>
        </RecoveryLayout>
      }
    >
      <VerifyCodeContent searchParams={searchParams} />
    </Suspense>
  );
}
