import type { Order } from "../types/order.types";

export const accountOrders: Order[] = [
  {
    id: "76188",
    placedAt: "Feb 2, 2026",
    status: "Processing",
    city: "Sadat City",
    address: "Sadat City, Abo Bakr",
    phone: "01097514862",
    subtotal: 149,
    expanded: true,
    items: [{ id: "order-item-1", title: "Woman Shawl", imageCover: "", quantity: 1, unitPrice: 149 }],
  },
  ...[
    ["76651", "Feb 8, 2026", "Processing", "261743", 18],
    ["76653", "Feb 8, 2026", "On the way", "647", 3],
    ["77053", "Feb 11, 2026", "Processing", "787", 5],
    ["77055", "Feb 11, 2026", "On the way", "1392", 3],
    ["77056", "Feb 11, 2026", "On the way", "489", 3],
    ["77058", "Feb 11, 2026", "Processing", "498", 2],
    ["77081", "Feb 11, 2026", "On the way", "5477", 3],
  ].map(([id, placedAt, status, subtotal, quantity]) => ({
    id: String(id),
    placedAt: String(placedAt),
    status: status as Order["status"],
    city: "Sadat City",
    address: "Sadat City, Abo Bakr",
    phone: "01097514862",
    subtotal: Number(subtotal),
    items: Array.from({ length: Math.min(Number(quantity), 3) }, (_, index) => ({
      id: `${id}-${index}`,
      title: "Woman Shawl",
      imageCover: "",
      quantity: 1,
      unitPrice: 149,
    })),
  })),
];
