
export interface Product {
  id: string;
  name: string;
  price: number;
  shopId: string;
  shopName: string;
  category: string;
  image: string;
  description: string;
  sizes: string[];
}

export interface Shop {
  id: string;
  name: string;
  owner: string;
  address: string;
  rating: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type View = 'customer' | 'seller' | 'checkout' | 'product-detail';
