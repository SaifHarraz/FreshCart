import AuthPageLayout from "@/features/auth/components/AuthPageLayout/AuthPageLayout";
import LoginForm from "@/features/auth/components/LoginForm/LoginForm";
import LoginMarketingPanel from "@/features/auth/components/LoginMarketingPanel/LoginMarketingPanel";

export default function LoginPage() {
  return (
    <AuthPageLayout marketing={<LoginMarketingPanel />}>
      <LoginForm />
    </AuthPageLayout>
  );
}
