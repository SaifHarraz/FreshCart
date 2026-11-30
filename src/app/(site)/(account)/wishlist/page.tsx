import WishlistPageView from "@/features/account/components/WishlistPageView/WishlistPageView";
import { wishlistItems } from "@/features/account/data/account-page.data";

export default function Page() {
  return <WishlistPageView items={wishlistItems} />;
}
