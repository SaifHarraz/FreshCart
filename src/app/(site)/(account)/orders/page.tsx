import { Suspense } from "react";
import { connection } from "next/server";
import PageLoader from "@/components/shared/PageLoader";
import OrdersPageView from "@/features/orders/components/OrdersPageView/OrdersPageView";
import { getUserOrders } from "@/features/orders/actions/orders.actions";

async function OrdersContent() {
  await connection();
  const data = await getUserOrders();
  return <OrdersPageView orders={data} />;
}

export default function Page() {
  return <Suspense fallback={<PageLoader label="Loading your orders..." />}><OrdersContent /></Suspense>;
}
