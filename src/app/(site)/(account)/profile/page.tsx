import ProfileSettingsPageView from "@/features/profile/components/ProfileSettingsPageView/ProfileSettingsPageView";
import { accountProfile } from "@/features/profile/data/profile.data";

export default function Page() {
  return <ProfileSettingsPageView profile={accountProfile} />;
}
