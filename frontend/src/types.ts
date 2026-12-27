export interface Product {
  _id?: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  category: 'Serums' | 'Moisturizers' | 'Face Oils' | 'Mists';
  badge: string | null;
  image: string;
  placeholderColor: string;
  sortOrder: number;
  featured: boolean;
}

export interface Treatment {
  _id?: string;
  slug: string;
  name: string;
  duration: string;
  description: string;
  price: number;
  sortOrder: number;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  placeholderColor: string;
  quantity: number;
}

export interface CartState {
  sessionId: string;
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  qualifiesForFreeShipping: boolean;
}

export interface CreateOrderPayload {
  email: string;
  firstName: string;
  lastName: string;
  streetAddress: string;
  city: string;
  pinCode: string;
  deliveryMethod: 'standard' | 'express';
}

export interface OrderConfirmation {
  orderNumber: string;
  email: string;
  firstName: string;
  lastName: string;
  streetAddress: string;
  city: string;
  pinCode: string;
  deliveryMethod: 'standard' | 'express';
  items: Array<CartItem & { lineTotal: number }>;
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: string;
  cardLast4: string;
  status: string;
  createdAt?: string;
}

export type RouteKey =
  | 'home'
  | 'treatments'
  | 'shop'
  | 'shop-search'
  | 'shop-bag'
  | 'payment';
