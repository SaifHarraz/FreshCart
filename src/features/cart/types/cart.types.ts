
export type CartProduct = {
  _id: string;
  title: string;
  slug: string;
  quantity: number;
  imageCover: string;
  ratingsAverage: number;
  id: string;
  category: {
    _id: string;
    name: string;
    slug: string;
    image: string;
  };
  brand: {
    _id: string;
    name: string;
    slug: string;
    image: string;
  };
  subcategory: {
    _id: string;
    name: string;
    slug: string;
    category: string;
  }[];
};

export type CartItem = {
  _id: string;
  count: number;
  product: CartProduct;
  price: number;
};

export type CartData = {
  _id: string;
  cartOwner: string;
  products: CartItem[];
  createdAt: string;
  updatedAt: string;
  totalCartPrice: number;
};

export type CartResponse = {
  status: "success";
  message: string;
  numOfCartItems: number;
  cartId: string;
  data: CartData;
};

export type CartPageProps = {
  cart: CartData | null;
  numOfCartItems: number;
  apiTokenAvailable: boolean;

};
