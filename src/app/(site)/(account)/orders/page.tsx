import OrdersPageView from "@/features/account/components/OrdersPageView/OrdersPageView";
import { accountOrders } from "@/features/account/data/account-page.data";

export default function Page() {
  return <OrdersPageView orders={accountOrders} />;
}
