import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/nexth-auth/authOptions";
import ProfileSettingsPageView from "@/features/profile/components/ProfileSettingsPageView/ProfileSettingsPageView";

async function SettingsContent() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  return <ProfileSettingsPageView profile={{ name: session.user.name ?? "", email: session.user.email ?? "", phone: session.user.phone ?? "", userId: session.user.id }} />;
}
export default function Page() {
  return <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center"><div className="text-center"><div className="mx-auto mb-4 size-10 animate-spin rounded-full border-4 border-green-100 border-t-green-600"/><p className="text-gray-500">Loading profile...</p></div></div>}><SettingsContent /></Suspense>;
}
