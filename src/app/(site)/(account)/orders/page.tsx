import OrdersPageView from "@/features/orders/components/OrdersPageView/OrdersPageView";
import { accountOrders } from "@/features/orders/data/orders.data";

export default function Page() {
  return <OrdersPageView orders={accountOrders} />;
}
