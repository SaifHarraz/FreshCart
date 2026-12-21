import AuthPageLayout from "@/features/auth/components/AuthPageLayout/AuthPageLayout";
import AuthMarketingPanel from "@/features/auth/components/AuthMarketingPanel/AuthMarketingPanel";
import SignupForm from "@/features/auth/components/SignupForm/SignupForm";
import { signupBenefits, signupTestimonial } from "@/features/auth/data/auth-page.data";

export default function SignupPage() {
  return (
    <AuthPageLayout
      showMarketingOnMobile
      marketing={
        <AuthMarketingPanel
          title={<>Welcome to <span className="text-green-600">FreshCart</span></>}
          description="Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep."
          benefits={signupBenefits}
          testimonial={signupTestimonial}
        />
      }
    >
      <SignupForm />
    </AuthPageLayout>
  );
}
