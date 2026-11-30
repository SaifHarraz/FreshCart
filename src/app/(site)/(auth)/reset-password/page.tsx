import RecoveryLayout from "@/features/auth/components/RecoveryLayout/RecoveryLayout";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm/ResetPasswordForm";

export default async function Page({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email = "" } = await searchParams;
  return <RecoveryLayout step={3}><ResetPasswordForm email={email} /></RecoveryLayout>;
}
