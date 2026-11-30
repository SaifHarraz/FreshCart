import type {
  AccountProduct,
  AccountProfile,
  Order,
  SavedAddress,
  WishlistProduct,
} from "../types/account.types";

// Presentation fixtures keep these screens useful before account data is connected.
export const accountProfile: AccountProfile = {
  name: "Usama",
  role: "User",
};

export const savedAddresses: SavedAddress[] = [
  {
    id: "address-1",
    name: "Sadat City",
    city: "Sadat City",
    address: "Sadat City, Abo Bakr",
    phone: "01097514862",
    isDefault: true,
  },
];

export const cartItems: AccountProduct[] = [
  { _id: "cart-1", title: "Woman Shawl", imageCover: "", price: 149, quantity: 2, sku: "5CA0AD", categoryName: "Women's Fashion", inStock: true },
  { _id: "cart-2", title: "Woman Standart Fit Knitted Cardigan", imageCover: "", price: 499, quantity: 1, sku: "5CA084", categoryName: "Women's Fashion", inStock: true },
  { _id: "cart-3", title: "Woman Shawl", imageCover: "", price: 349, quantity: 2, sku: "5CA096", categoryName: "Women's Fashion", inStock: true },
  { _id: "cart-4", title: "Woman Bordeaux Long Sleeve Blouse BORDEAUX", imageCover: "", price: 499, quantity: 1, sku: "5CA090", categoryName: "Women's Fashion", inStock: true },
];

export const wishlistItems: WishlistProduct[] = [
  { _id: "wish-1", title: "Hoops 3.0 Low Classic Vintage Shoes", imageCover: "", price: 1629, categoryName: "Men's Fashion" },
  { _id: "wish-2", title: "Galaxy 6 Running Shoes", imageCover: "", price: 1629, categoryName: "Men's Fashion" },
  { _id: "wish-3", title: "Victus 16-D1016Ne Laptop With 16-Inch Display Core I7-12700H Processor 16Gb Ram 1Tb Nvidia Geforce Rtx3050 Ti Graphics English/Arabic Ceramic White", imageCover: "", price: 42960, categoryName: "Electronics" },
  { _id: "wish-4", title: "Duramo 10 Running Shoes", imageCover: "", price: 1999, priceAfterDiscount: 1314, categoryName: "Men's Fashion" },
  { _id: "wish-5", title: "Woman Shawl", imageCover: "", price: 149, categoryName: "Women's Fashion" },
];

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
