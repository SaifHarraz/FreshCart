export type OrderStatus = "Processing" | "On the way" | "Delivered" | "Cancelled";

export type OrderItem = {
  id: string;
  title: string;
  imageCover: string;
  quantity: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  placedAt: string;
  status: OrderStatus;
  city: string;
  address: string;
  phone: string;
  items: OrderItem[];
  subtotal: number;
  expanded?: boolean;
};

export type OrdersPageProps = { orders: Order[] };
export type OrderCardProps = { order: Order };
