export type ApiOrder = {
  _id: string;
  createdAt: string;
  isDelivered: boolean;
  paymentMethodType:"cash"|"card"
  isPaid: boolean;
  totalOrderPrice: number;
  shippingAddress: { city: string; details: string; phone: string };
  cartItems: Array<{
    _id: string;
    count: number;
    price: number;
    product: { _id: string; title: string; imageCover: string };
  }>;
};

export type OrdersPageProps = { orders: ApiOrder[] };
export type OrderCardProps = { order: ApiOrder };
