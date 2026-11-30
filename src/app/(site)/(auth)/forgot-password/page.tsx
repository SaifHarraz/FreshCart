import RecoveryLayout from "@/features/auth/components/RecoveryLayout/RecoveryLayout";
import ForgotPasswordForm from "@/features/auth/components/ForgotPasswordForm/ForgotPasswordForm";

export default async function Page({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email = "" } = await searchParams;
  return <RecoveryLayout step={1}><ForgotPasswordForm email={email} /></RecoveryLayout>;
}
