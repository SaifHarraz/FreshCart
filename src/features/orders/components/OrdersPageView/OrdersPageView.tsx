import Link from "next/link";
import { ArrowRight, Banknote, CalendarDays, ChevronDown, ChevronUp, ClipboardList, CreditCard, MapPin, Package, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import AccountContentHeading from "@/features/account/components/AccountContentHeading/AccountContentHeading";
import AccountProductImage from "@/features/account/components/AccountProductImage/AccountProductImage";
import type { OrderCardProps, OrdersPageProps } from "@/features/orders/types/order.types";

const currency = (amount: number) => new Intl.NumberFormat("en-US").format(amount);

function OrderCard({ order }: OrderCardProps) {
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const firstItem = order.items[0];
  const onTheWay = order.status === "On the way";
  return <details open={order.expanded} className={`group overflow-hidden rounded-2xl border bg-white shadow-sm ${order.expanded ? "border-green-200" : "border-gray-100"}`}>
    <summary className="grid cursor-pointer list-none gap-4 p-4 sm:grid-cols-[112px_minmax(0,1fr)_auto] sm:items-start sm:p-6 [&::-webkit-details-marker]:hidden">
      <div className="relative"><AccountProductImage src={firstItem?.imageCover ?? ""} alt={firstItem?.title ?? "Order item"} className="size-24 sm:size-28"/>{order.items.length > 1 && <span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">+{order.items.length - 1}</span>}</div>
      <div className="min-w-0"><Badge variant="secondary" className={onTheWay ? "gap-1 bg-green-100 text-blue-700" : "gap-1 bg-amber-100 text-amber-700"}>{onTheWay ? <ShoppingBag className="size-3"/> : <CalendarDays className="size-3"/>}{order.status}</Badge><h2 className="mt-2 text-lg font-bold text-gray-900"><span className="text-gray-400">#</span> {order.id}</h2><p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500"><span className="flex items-center gap-1"><CalendarDays className="size-3.5"/>{order.placedAt}</span><span>•</span><span className="flex items-center gap-1"><Package className="size-3.5"/>{itemCount} item{itemCount === 1 ? "" : "s"}</span><span>•</span><span className="flex items-center gap-1"><MapPin className="size-3.5"/>{order.city}</span></p><p className="mt-3 text-xl font-bold text-gray-900">{currency(order.subtotal)} <span className="text-xs font-normal text-gray-400">EGP</span></p></div>
      <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end"><span className={`flex size-10 items-center justify-center rounded-xl ${onTheWay ? "bg-purple-50 text-purple-600" : "bg-gray-100 text-gray-600"}`}>{onTheWay ? <CreditCard className="size-4"/> : <Banknote className="size-4"/>}</span><span className="hidden rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 group-open:inline-flex">Hide <ChevronUp className="ml-2 size-4"/></span><span className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 group-open:hidden">Details <ChevronDown className="ml-2 size-4"/></span></div>
    </summary>
    <div className="space-y-5 border-t border-gray-100 bg-gray-50/70 p-4 sm:p-6">
      <h3 className="flex items-center gap-2 text-sm font-semibold"><span className="flex size-6 items-center justify-center rounded-md bg-green-100 text-green-700"><ClipboardList className="size-3.5"/></span>Order Items</h3>
      <div className="space-y-3">{order.items.map((item) => <div key={item.id} className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3"><AccountProductImage src={item.imageCover} alt={item.title} className="size-14 rounded-lg"/><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{item.title}</p><p className="text-xs text-gray-500">{item.quantity} × {currency(item.unitPrice)} EGP</p></div><b>{currency(item.quantity * item.unitPrice)} <span className="text-xs font-normal text-gray-400">EGP</span></b></div>)}</div>
      <div className="grid gap-3 md:grid-cols-2"><section className="rounded-xl border border-gray-100 bg-white p-4"><h3 className="flex items-center gap-2 text-sm font-semibold"><MapPin className="size-4 text-green-600"/>Delivery Address</h3><p className="mt-3 font-medium">{order.city}</p><p className="mt-1 text-sm text-gray-500">{order.address}</p><p className="mt-3 text-sm text-gray-500">{order.phone}</p></section><section className="rounded-xl border border-amber-200 bg-amber-100 p-4"><h3 className="flex items-center gap-2 text-sm font-semibold"><CalendarDays className="size-4 text-amber-600"/>Order Summary</h3><dl className="mt-3 space-y-2 text-sm"><div className="flex justify-between"><dt>Subtotal</dt><dd>{currency(order.subtotal)} EGP</dd></div><div className="flex justify-between border-b border-amber-200 pb-2"><dt>Shipping</dt><dd>Free</dd></div><div className="flex justify-between pt-1 font-semibold"><dt>Total</dt><dd>{currency(order.subtotal)} EGP</dd></div></dl></section></div>
    </div>
  </details>;
}

export default function OrdersPageView({ orders }: OrdersPageProps) {
  return <div className="mx-auto w-full max-w-screen-2xl px-4 py-7 md:py-8">
    <AccountContentHeading title="My Orders" description={`Track and manage your ${orders.length} orders`} icon={ShoppingBag} action={<Link href="/products" className="inline-flex items-center gap-2 text-sm text-green-700"><ArrowRight className="size-4"/>Continue Shopping</Link>}/>
    {orders.length ? <div className="mt-8 space-y-4">{orders.map((order) => <OrderCard key={order.id} order={order}/>)}</div> : <div className="mt-8 rounded-2xl border bg-white py-14 text-center"><Package className="mx-auto size-10 text-gray-300"/><h2 className="mt-4 font-semibold">No orders yet</h2><p className="mt-1 text-sm text-gray-500">Your completed purchases will appear here.</p><Button className="mt-5" nativeButton={false} render={<Link href="/products">Start Shopping</Link>}/></div>}
  </div>;
}
