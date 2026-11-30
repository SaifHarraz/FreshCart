import RecoveryLayout from "@/features/auth/components/RecoveryLayout/RecoveryLayout";
import VerifyCodeForm from "@/features/auth/components/VerifyCodeForm/VerifyCodeForm";

export default async function Page({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email = "" } = await searchParams;
  return <RecoveryLayout step={2}><VerifyCodeForm email={email} /></RecoveryLayout>;
}
