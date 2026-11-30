import ProfileSettingsPageView from "@/features/account/components/ProfileSettingsPageView/ProfileSettingsPageView";
import { accountProfile } from "@/features/account/data/account-page.data";

export default function Page() {
  return <ProfileSettingsPageView profile={accountProfile} />;
}
