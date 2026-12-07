import WishlistPageView from "@/features/wishlist/components/WishlistPageView/WishlistPageView";
import { wishlistItems } from "@/features/wishlist/data/wishlist.data";

export default function Page() {
  return <WishlistPageView items={wishlistItems} />;
}
